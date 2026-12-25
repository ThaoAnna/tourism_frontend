// Turns Natural Earth coastlines (public domain, via world-atlas) into the dots
// drawn on the globe (land-dots.bin: Int16 pairs of [latitude, longitude] in 1/100
// degree) and into the flat map on the tour cards (land-map.svg).
// Run with: npm run generate:land
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const atlas = JSON.parse(readFileSync(require.resolve('world-atlas/land-50m.json'), 'utf8'));
const OUTPUT = new URL('../src/features/globe/land-dots.bin', import.meta.url);

// Every tour is in Europe, so only that region needs fine detail.
const EUROPE = { south: 33, north: 72, west: -12, east: 45 };
const EUROPE_STEP = 0.35;
const WORLD_STEP = 0.8;

const inEurope = (lat, lon) =>
  lat >= EUROPE.south && lat <= EUROPE.north && lon >= EUROPE.west && lon <= EUROPE.east;

const polygons = feature(atlas, atlas.objects.land)
  .features.flatMap(({ geometry }) =>
    geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  )
  .map((rings) => {
    const lons = rings[0].map(([lon]) => lon);
    const lats = rings[0].map(([, lat]) => lat);
    return {
      rings,
      west: Math.min(...lons),
      east: Math.max(...lons),
      south: Math.min(...lats),
      north: Math.max(...lats),
    };
  });

/** Even-odd ray casting across all rings, so lakes count as outside. */
function contains(rings, lat, lon) {
  let inside = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [lonA, latA] = ring[i];
      const [lonB, latB] = ring[j];
      if (latA > lat !== latB > lat && lon < ((lonB - lonA) * (lat - latA)) / (latB - latA) + lonA) {
        inside = !inside;
      }
    }
  }
  return inside;
}

const isLand = (lat, lon) =>
  polygons.some(
    (p) =>
      lat >= p.south && lat <= p.north && lon >= p.west && lon <= p.east && contains(p.rings, lat, lon)
  );

const dots = [];
function scan(step, bounds, accept) {
  for (let lat = bounds.south; lat <= bounds.north; lat += step) {
    // Widen the longitude step towards the poles to keep the spacing even.
    const lonStep = step / Math.cos((lat * Math.PI) / 180);
    for (let lon = bounds.west; lon < bounds.east; lon += lonStep) {
      if (accept(lat, lon) && isLand(lat, lon)) dots.push(Math.round(lat * 100), Math.round(lon * 100));
    }
  }
}

scan(EUROPE_STEP, EUROPE, () => true);
scan(WORLD_STEP, { south: -84, north: 84, west: -180, east: 180 }, (lat, lon) => !inEurope(lat, lon));

writeFileSync(OUTPUT, Buffer.from(Int16Array.from(dots).buffer));
console.log(`${dots.length / 2} dots`);

// The flat map uses the projection in src/features/tours/routeMap.ts. Each run of land is
// one line whose dash pattern draws the dots, which keeps the file small.
const MAP = { north: 60, south: 28, west: -30, east: 56, lonScale: 0.725, unitsPerDegree: 10 };
const MAP_STEP = 3.5;
const mapWidth = (MAP.east - MAP.west) * MAP.lonScale * MAP.unitsPerDegree;
const mapHeight = (MAP.north - MAP.south) * MAP.unitsPerDegree;
const round = (value) => Number(value.toFixed(2));

let runs = '';
for (let row = 0; row * MAP_STEP <= mapHeight; row++) {
  const y = row * MAP_STEP;
  const lat = MAP.north - y / MAP.unitsPerDegree;
  let start = null;
  for (let x = row % 2 ? MAP_STEP / 2 : 0; x <= mapWidth + MAP_STEP; x += MAP_STEP) {
    const land = x <= mapWidth && isLand(lat, MAP.west + x / MAP.unitsPerDegree / MAP.lonScale);
    if (land) start ??= x;
    else if (start !== null) {
      runs += `M${round(start)} ${round(y)}h${round(x - start - MAP_STEP + 0.1)}`;
      start = null;
    }
  }
}
writeFileSync(
  new URL('../src/features/tours/land-map.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" width="${mapWidth}" height="${mapHeight}" viewBox="0 0 ${mapWidth} ${mapHeight}"><path d="${runs}" fill="none" stroke="#8fb3d1" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="0 ${MAP_STEP}"/></svg>\n`
);
