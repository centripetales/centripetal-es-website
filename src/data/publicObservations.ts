import data from "./observations.json";

// Written at build time by scripts/fetch-observations.cjs, newest first.
export type PublicObservation = {
  id: string;
  text: string;
  captured_at: string;
  photos: { url: string; description: string }[];
};

export const publicObservations = data.observations as PublicObservation[];
