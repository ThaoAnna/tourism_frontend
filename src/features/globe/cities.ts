export interface City {
  name: string;
  lat: number;
  lon: number;
}

const COORDINATES: Record<string, [lat: number, lon: number]> = {
  Paris: [48.857, 2.352],
  Bordeaux: [44.838, -0.579],
  Monaco: [43.738, 7.425],
  Zurich: [47.377, 8.542],
  Florence: [43.77, 11.256],
  Venice: [45.441, 12.316],
  Rome: [41.903, 12.496],
  Amalfi: [40.634, 14.603],
  Athens: [37.984, 23.728],
  Santorini: [36.393, 25.462],
};

/** Tours call the same stop "Amalfi" and "Amalfi Coast". */
const shortName = (name: string) => name.replace(/ Coast$/, '');

/** Unknown stops are skipped: a new tour must not break the globe. */
export function toCities(route: string[]): City[] {
  return route.flatMap((stop) => {
    const name = shortName(stop);
    const coordinates = COORDINATES[name];
    return coordinates ? [{ name, lat: coordinates[0], lon: coordinates[1] }] : [];
  });
}
