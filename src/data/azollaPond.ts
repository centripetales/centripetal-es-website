// Azolla Pond "Coverage %" readings, as returned by the farm's MCP server
// (get_metric_history for the Azolla Pond, plus get_observation_photos for each
// observation), retrieved 2026-12-12. Values are vision-LLM / by-eye estimates from
// photos. Claims are the AI-written summaries the server returns; photo notes are the
// user's own words, verbatim. Nothing here is adjusted.
export interface Photo {
  url: string;
  note?: string; // the user's own note on the photo, verbatim
}

export interface Reading {
  at: string; // ISO time, Asia/Manila (+08:00)
  value: number;
  claim?: string; // AI-written summary of the observation, as returned by the server
  photos?: Photo[];
}

const IMG = "https://cwf-dev-assets.s3.us-west-2.amazonaws.com/organizations/00000000-0000-0000-0000-000000000001/images/";
const img = (file: string, note?: string): Photo => ({ url: IMG + file, note });

export const azollaPondReadings: Reading[] = [
  {
    at: "2026-10-04T05:44:00+08:00",
    value: 15,
    claim: "The measurement was taken but the color result was hard to determine. Gemini says to shake reagent 2 before testing. The sample water was already clear, and the 3-minute wait had already elapsed before the color-read difficulty was noted.",
    photos: [
      img("b4chob9-1000037936.jpg", "I took this measurement but it's hard to determine the color. Gemini says to shake regeant 2 before testing.. the sample water was already clear and I had waited the 3 minutes."),
    ],
  },
  {
    at: "2026-10-09T17:42:00+08:00",
    value: 30,
    claim: "After 10 hours of rain, brown material is floating on the pond surface and the water has gone murky. Compost was added to the water 2 days prior, but the current appearance looks more like something washed into it. The pond sides are visibly sloped. White goose feathers are also present on the water.",
    photos: [
      img("wzwedjk-1000038356.jpg", "After the 10hours of rain I notice brown floating on the surface and the color of the pond went murky. I did put compost in the water 2 days ago but this looks more like something washed I to it. I can see the sides slope into the pond."),
    ],
  },
  {
    at: "2026-10-11T07:30:00+08:00",
    value: 40,
    claim: "Maybe 30% coverage.",
    photos: [
      img("uqdfgw4-17916750122825046196060992248394.jpg", "Maybe 30% coverage"),
    ],
  },
  {
    at: "2026-10-13T11:46:00+08:00",
    value: 35,
    claim: "The algae is back at the surface, and there are lots of bubbles on it, which matches what the AI previously described — that sunlight enables photosynthesis and growth, and produces bubbles that cause the algae to float.",
    photos: [
      img("1tylha8-1000038531.jpg", "The algae is back at the surface"),
      img("34zbu8l-1000038532.jpg", "I can see how there are lots of bubbles on the algae which matches with the description ai mentioned that sunlight allows photosynthesis and growth and produces bubbles that cause the algae to float "),
    ],
  },
  {
    at: "2026-10-17T06:18:00+08:00",
    value: 60,
    claim: "Added azolla from the blue bin; the azolla is much greener. Coverage is stuck at 20%.",
    photos: [
      img("grnv613-17921890977146056866062345836304.jpg", "I added azolla from the blue bin and they are much greener."),
      img("hgnok7b-17921891208476462973172006906939.jpg", "Coverage is stuck at 20%"),
    ],
  },
  {
    at: "2026-10-18T13:14:00+08:00",
    value: 85,
    claim: "Ai says the tadpoles might have helped eat what was making the water murky; the rain could have also diluted it; and the azolla and bottom algae could have used up the nutrients the suspended algae were feeding on. The water became clear and the algae at the bottom is now visible. The azolla are dispersed. Small tadpoles can be seen.",
    photos: [
      img("l4zzllf-1000038789.jpg", "The water became clear and I can see the algae at the bottom."),
      img("odtjbx9-1000038790.jpg", "The azolla are dispersed."),
      img("7hc7401-1000038791.jpg", "Small tadpoles can be seen."),
    ],
  },
  {
    at: "2026-10-25T16:17:00+08:00",
    value: 65,
    claim: "Ash was the intended amendment but was unavailable; compost mixed with dirt was used as a substitute. Azolla is starting to yellow. AI identified likely low nutrients as the cause, based on the roots being unusually long at about an inch. A photo taken at the pond failed to upload and was screenshotted from the thumbnail instead.",
    photos: [
      img("qir8hp4-1000039235.jpg", "Azolla is starting to zellow"),
      img("d8vq30x-1000039236.jpg"),
      img("vew4azy-1000039260.jpg", "Ai said must likely nutrients are low if roots were long. "),
      img("6o4a4hp-1000039262.jpg"),
      img("b3mv0d0-1000039265.png", "The roots were about an inch long so unusually long. I took this photo at the pond and it failed to upload so I screenshotted the thumbnail"),
    ],
  },
  {
    at: "2026-10-28T22:02:00+08:00",
    value: 85,
    claim: "The pond is described as \"mostly covered,\" with no specification of what is covering it (e.g., aquatic vegetation, algae, debris, netting, or other material), the percentage of surface coverage, or which pond is referenced.",
    photos: [
      img("3y2ki9p-1000039376.jpg", "The pond is mostly covered"),
    ],
  },
  {
    at: "2026-11-01T15:31:00+08:00",
    value: 90,
    claim: "Algae has decreased, probably due to shading from the azolla. The pond is almost fully covered.",
    photos: [
      img("vc2o3dv-1000039479.jpg", "The pond is almost fully covered."),
    ],
  },
  {
    at: "2026-11-05T10:43:00+08:00",
    value: 95,
    claim: "Started harvesting azolla to apply as mulch around vetiver. The net being used is small and not deep, making it not great for the task. Azolla is fully covering the water surface with no algae present. Growth rate doubled once I stopped adding azolla.",
    photos: [
      img("zci9e5k-1000039715.jpg", "Azolla is fully covering the surface with no algae"),
      img("5s14y5u-1000039967.png", "Growth rate doubling once I stopped adding azolla."),
    ],
  },
  { at: "2026-11-07T16:34:00+08:00", value: 80 },
  { at: "2026-11-12T20:17:00+08:00", value: 65 },
  { at: "2026-11-13T19:20:00+08:00", value: 65 },
  { at: "2026-11-16T09:27:00+08:00", value: 95 },
  { at: "2026-11-16T11:37:00+08:00", value: 65 },
  { at: "2026-11-16T11:52:00+08:00", value: 35 },
  { at: "2026-11-18T18:59:00+08:00", value: 100 },
  { at: "2026-11-28T17:28:00+08:00", value: 70 },
];

export interface PondEvent {
  at: string;
  label: string;
}

// What was done to the pond, from the observation notes returned with the readings.
export const azollaPondEvents: PondEvent[] = [
  { at: "2026-10-17T06:18:00+08:00", label: "Azolla added from the blue bin" },
  { at: "2026-11-07T16:34:00+08:00", label: "Coconut-shell ash added" },
  { at: "2026-11-13T19:20:00+08:00", label: "Aged compost added (about 0.5 L)" },
  { at: "2026-11-28T17:28:00+08:00", label: "Compost placed at the bottom" },
];

// The Oct 9 observation has a second photo attached, taken Sep 26, 2026, which shows
// the pond just after seeding: open water with a few small flecks of azolla. It was never
// logged as a Coverage % reading. This is a visual estimate made from that photo, not a
// recorded value, and is shown separately wherever it is used.
export const azollaPondStartEstimate: Reading = {
  at: "2026-09-26T06:22:00+08:00",
  value: 1,
  photos: [img("x0jx4xb-1000037723.jpg")],
};

// The graph runs from the first reading to a fully covered pond (Nov 5).
const CUTOFF = new Date("2026-11-05T23:59:59+08:00").getTime();
export const visibleReadings = azollaPondReadings.filter((x) => new Date(x.at).getTime() <= CUTOFF);
export const visibleEvents = azollaPondEvents.filter((e) => new Date(e.at).getTime() <= CUTOFF);
