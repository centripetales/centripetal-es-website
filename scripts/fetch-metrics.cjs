/* eslint-disable */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const pg = require('pg');
const { Pool } = pg;

const DB_HOST = process.env.DB_HOST;
const DB_PORT = process.env.DB_PORT;
const DB_NAME = process.env.DB_NAME;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;

const hasDbConfig = DB_HOST || DB_PORT || DB_NAME || DB_USER || DB_PASSWORD;

let pool = null;

if (hasDbConfig) {
  const missing = [];
  if (!DB_HOST) missing.push('DB_HOST');
  if (!DB_PORT) missing.push('DB_PORT');
  if (!DB_NAME) missing.push('DB_NAME');
  if (!DB_USER) missing.push('DB_USER');
  if (!DB_PASSWORD) missing.push('DB_PASSWORD');

  if (missing.length > 0) {
    throw new Error(`Database environment variables partially specified. Missing: ${missing.join(', ')}`);
  }

  pool = new Pool({
    host: DB_HOST,
    port: parseInt(DB_PORT, 10),
    database: DB_NAME,
    user: DB_USER,
    password: DB_PASSWORD,
    ssl: { rejectUnauthorized: false }
  });
}

const outputDir = path.join(__dirname, '../src/data');
const outputFile = path.join(outputDir, 'metrics.json');

// Requests handled by the MCP server (the cwf-mcp-server Lambda) over the last `daysAgo` days.
// Each Lambda invocation is one HTTP request to the MCP endpoint, so this counts every request
// from an AI client (tool calls as well as the protocol's own handshake/list requests).
function getMcpInteractions(daysAgo) {
  try {
    const startTime = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
    const endTime = new Date().toISOString();
    const period = daysAgo * 24 * 60 * 60;

    const cmd = `aws cloudwatch get-metric-statistics --namespace AWS/Lambda --metric-name Invocations --dimensions Name=FunctionName,Value=cwf-mcp-server --statistics Sum --start-time ${startTime} --end-time ${endTime} --period ${period} --region us-west-2`;

    const output = execSync(cmd, { stdio: ['pipe', 'pipe', 'ignore'] }).toString();
    const data = JSON.parse(output);
    if (data.Datapoints && data.Datapoints.length > 0) {
      return Math.round(data.Datapoints[0].Sum);
    }
    return 0;
  } catch (err) {
    console.warn(`Failed to fetch MCP interactions for the last ${daysAgo} days:`, err.message);
    return null;
  }
}

// Key information tracked each month across the farm, by when it happened (Asia/Manila), for the
// dashboard chart. Entries added more than two days after they happened (bulk imports and
// backfills) are left out, so the chart shows day-to-day tracking. Observations are grouped by
// whether they are tied to an action, and receipts (observations linked to a financial record) are
// their own group. Photos are the photos attached to those observations.
async function getMonthlyActivity(client) {
  const link = t => `EXISTS (SELECT 1 FROM state_links x WHERE x.state_id = s.id AND x.entity_type = '${t}')`;
  const tracked = `s.captured_at >= '2026-01-01'
        AND s.created_at - s.captured_at <= INTERVAL '2 days'
        AND (s.state_text IS NULL OR (s.state_text NOT LIKE '[%' AND s.state_text NOT LIKE '{%'))
        AND NOT ${link('organization')}`;

  const actions = await client.query(
    `SELECT to_char(created_at AT TIME ZONE 'Asia/Manila', 'YYYY-MM') AS m, COUNT(*) AS n
       FROM actions
      WHERE created_at >= '2026-01-01'
        AND NOT (completed_at IS NOT NULL AND completed_at < created_at - INTERVAL '2 days')
      GROUP BY 1`);
  const observations = await client.query(
    `SELECT to_char(s.captured_at AT TIME ZONE 'Asia/Manila', 'YYYY-MM') AS m,
            COUNT(*) FILTER (WHERE ${link('action')}) AS tied,
            COUNT(*) FILTER (WHERE NOT ${link('action')} AND ${link('financial_record')}) AS receipts,
            COUNT(*) FILTER (WHERE NOT ${link('action')} AND NOT ${link('financial_record')}) AS field
       FROM states s WHERE ${tracked} GROUP BY 1`);
  const photos = await client.query(
    `SELECT to_char(s.captured_at AT TIME ZONE 'Asia/Manila', 'YYYY-MM') AS m, COUNT(sp.id) AS n
       FROM states s JOIN state_photos sp ON sp.state_id = s.id
      WHERE ${tracked} GROUP BY 1`);

  const byMonth = {};
  const month = m => (byMonth[m] = byMonth[m] || { month: m, actions: 0, tied: 0, field: 0, receipts: 0, photos: 0 });
  for (const r of actions.rows) month(r.m).actions = +r.n;
  for (const r of observations.rows) Object.assign(month(r.m), { tied: +r.tied, field: +r.field, receipts: +r.receipts });
  for (const r of photos.rows) month(r.m).photos = +r.n;
  return Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month));
}

function writeFallbackOrPreserve() {
  // If file doesn't exist, write default/fallback values so build doesn't break
  if (!fs.existsSync(outputFile)) {
    const fallbackMetrics = {
      assets: 1148,
      observations: 6244,
      actions: 563,
      images: 4447,
      transactions: 3398,
      experiences: 0,
      policies: 0,
      mcp: 6328,
      growth: {
        assets: 0,
        observations: 108,
        actions: 1,
        images: 89,
        transactions: 16,
        experiences: 0,
        policies: 0,
        mcp: 1569
      },
      lastUpdated: new Date().toISOString()
    };
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    fs.writeFileSync(outputFile, JSON.stringify(fallbackMetrics, null, 2), 'utf-8');
    console.log(`Wrote fallback/default metrics to ${outputFile} (unreachable DB)`);
  } else {
    console.log(`Preserving existing metrics at ${outputFile}`);
  }
}

async function fetchMetrics() {
  console.log('Fetching live telemetry counts from PostgreSQL database...');
  
  if (!pool) {
    console.warn('Database configuration not provided. Skipping live PostgreSQL query.');
    writeFallbackOrPreserve();
    return;
  }

  let client;
  try {
    client = await pool.connect();
    const statesCount = await client.query('SELECT COUNT(*) FROM states');
    const photosCount = await client.query('SELECT COUNT(*) FROM state_photos');
    const actionsCount = await client.query('SELECT COUNT(*) FROM actions');
    const toolsCount = await client.query('SELECT COUNT(*) FROM tools');
    const transactionsCount = await client.query('SELECT COUNT(*) FROM financial_records');
    const experiencesCount = await client.query('SELECT COUNT(*) FROM experiences');
    const policiesCount = await client.query('SELECT COUNT(*) FROM policy');

    // Growth queries (last 7 days)
    const statesGrowth = await client.query("SELECT COUNT(*) FROM states WHERE captured_at >= NOW() - INTERVAL '7 days'");
    const photosGrowth = await client.query(`
      SELECT COUNT(*) 
      FROM state_photos sp 
      JOIN states s ON sp.state_id = s.id 
      WHERE s.captured_at >= NOW() - INTERVAL '7 days'
    `);
    const actionsGrowth = await client.query("SELECT COUNT(*) FROM actions WHERE created_at >= NOW() - INTERVAL '7 days'");
    const toolsGrowth = await client.query("SELECT COUNT(*) FROM tools WHERE created_at >= NOW() - INTERVAL '7 days'");
    const transactionsGrowth = await client.query("SELECT COUNT(*) FROM financial_records WHERE created_at >= NOW() - INTERVAL '7 days'");
    const experiencesGrowth = await client.query("SELECT COUNT(*) FROM experiences WHERE created_at >= NOW() - INTERVAL '7 days'");
    const policiesGrowth = await client.query("SELECT COUNT(*) FROM policy WHERE created_at >= NOW() - INTERVAL '7 days'");

    console.log('Querying AWS CloudWatch for MCP server interactions...');
    let previous = {};
    try { previous = JSON.parse(fs.readFileSync(outputFile, 'utf-8')); } catch (e) {}
    // If CloudWatch is unreachable, keep the last known values rather than inventing numbers.
    const mcp = getMcpInteractions(30) ?? previous.mcp ?? 0;
    const mcpGrowth = getMcpInteractions(7) ?? previous.growth?.mcp ?? 0;

    let activity = previous.activity ?? [];
    try { activity = (await getMonthlyActivity(client)) ?? activity; } catch (e) { console.warn('Monthly activity unavailable:', e.message); }

    const metricsData = {
      assets: parseInt(toolsCount.rows[0].count, 10),
      observations: parseInt(statesCount.rows[0].count, 10),
      actions: parseInt(actionsCount.rows[0].count, 10),
      images: parseInt(photosCount.rows[0].count, 10),
      transactions: parseInt(transactionsCount.rows[0].count, 10),
      experiences: parseInt(experiencesCount.rows[0].count, 10),
      policies: parseInt(policiesCount.rows[0].count, 10),
      mcp,
      growth: {
        assets: parseInt(toolsGrowth.rows[0].count, 10),
        observations: parseInt(statesGrowth.rows[0].count, 10),
        actions: parseInt(actionsGrowth.rows[0].count, 10),
        images: parseInt(photosGrowth.rows[0].count, 10),
        transactions: parseInt(transactionsGrowth.rows[0].count, 10),
        experiences: parseInt(experiencesGrowth.rows[0].count, 10),
        policies: parseInt(policiesGrowth.rows[0].count, 10),
        mcp: mcpGrowth
      },
      activity,
      lastUpdated: new Date().toISOString()
    };

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputFile, JSON.stringify(metricsData, null, 2), 'utf-8');
    console.log(`Successfully wrote actual telemetry metrics to ${outputFile}:`);
    console.log(metricsData);
  } catch (error) {
    console.error('Failed to query live metrics from database:', error.message);
    writeFallbackOrPreserve();
  } finally {
    if (client) {
      client.release();
    }
    if (pool) {
      await pool.end();
    }
  }
}

fetchMetrics().catch(err => {
  console.error('Unhandled script error:', err);
  process.exit(1);
});
