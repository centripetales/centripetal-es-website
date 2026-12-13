/* eslint-disable */
// Writes src/data/observations.json: the observations shared with the "Public"
// organization in CWF, on their own or through a shared tool, part or action.
// Without database settings, or if the database can't be reached, the last
// committed file is kept.
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const PUBLIC_ORG_NAME = process.env.PUBLIC_ORG_NAME || 'Public';
const S3_BUCKET_URL = 'https://cwf-dev-assets.s3.us-west-2.amazonaws.com';
const outputFile = path.join(__dirname, '../src/data/observations.json');

const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD } = process.env;

function keepExisting(reason) {
  console.warn(`${reason}. Keeping the existing observations.`);
  if (!fs.existsSync(outputFile)) {
    fs.writeFileSync(outputFile, JSON.stringify({ observations: [], lastUpdated: null }, null, 2), 'utf-8');
  }
}

const photoUrl = url => (url.startsWith('http') ? url : `${S3_BUCKET_URL}/${url.replace(/^\//, '')}`);

// Shares are states with an 'organization' link; those and other system
// records are not observations.
const SQL = `
  WITH public_org AS (SELECT id FROM organizations WHERE name = $1),
  shared_entities AS (
    SELECT sl_e.entity_type, sl_e.entity_id, sh.organization_id
      FROM state_links sl_o
      JOIN state_links sl_e ON sl_e.state_id = sl_o.state_id AND sl_e.entity_type <> 'organization'
      JOIN states sh ON sh.id = sl_o.state_id
     WHERE sl_o.entity_type = 'organization' AND sl_o.entity_id IN (SELECT id FROM public_org)
  )
  SELECT s.id, s.state_text AS text, s.captured_at,
         COALESCE((SELECT json_agg(json_build_object('url', sp.photo_url, 'description', COALESCE(sp.photo_description, ''))
                                   ORDER BY sp.photo_order)
                     FROM state_photos sp WHERE sp.state_id = s.id), '[]') AS photos
    FROM states s
   WHERE (
       EXISTS (SELECT 1 FROM shared_entities se
                WHERE se.entity_type = 'state' AND se.entity_id = s.id AND se.organization_id = s.organization_id)
       OR EXISTS (SELECT 1 FROM state_links sl
                    JOIN shared_entities se ON se.entity_type = sl.entity_type AND se.entity_id = sl.entity_id
                   WHERE sl.state_id = s.id AND sl.entity_type IN ('tool', 'part', 'action')
                     AND se.organization_id = s.organization_id)
     )
     AND NOT EXISTS (SELECT 1 FROM state_links sl WHERE sl.state_id = s.id AND sl.entity_type = 'organization')
     AND (s.state_text IS NULL OR (s.state_text NOT LIKE '[%' AND s.state_text NOT LIKE '{%'))
   ORDER BY s.captured_at DESC
   LIMIT 500`;

async function fetchObservations() {
  if (!DB_HOST || !DB_PORT || !DB_NAME || !DB_USER || !DB_PASSWORD) {
    return keepExisting('Database configuration not provided');
  }
  const pool = new Pool({
    host: DB_HOST, port: parseInt(DB_PORT, 10), database: DB_NAME, user: DB_USER, password: DB_PASSWORD,
    ssl: { rejectUnauthorized: false },
  });
  try {
    const { rows } = await pool.query(SQL, [PUBLIC_ORG_NAME]);
    const observations = rows.map(r => ({
      id: r.id,
      text: r.text || '',
      captured_at: r.captured_at,
      photos: r.photos.map(p => ({ url: photoUrl(p.url), description: p.description })),
    }));
    fs.writeFileSync(outputFile, JSON.stringify({ observations, lastUpdated: new Date().toISOString() }, null, 2), 'utf-8');
    console.log(`Wrote ${observations.length} public observations to ${outputFile}`);
  } catch (error) {
    keepExisting(`Failed to query public observations: ${error.message}`);
  } finally {
    await pool.end();
  }
}

fetchObservations().catch(err => {
  console.error('Unhandled script error:', err);
  process.exit(1);
});
