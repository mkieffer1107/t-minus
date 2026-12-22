/** The models behind the figures of the two Starlink lessons, against closed forms and a second method. */
import { describe, expect, test } from "bun:test";
import { LAKES, LAND } from "../src/widgets/systems/_coasts";
import { CITIES, COUNT, HEIGHT, KM_PER_MS, PARTNERS, PER_PLANE, PLANES, RE, dot, groundDistance, groundRange, place, positions, quickest, type City, type V3 } from "../src/widgets/systems/_mesh";
import { CD, DAY, LOST, MASS, SHELL, TARGET, THRUST, X_TOUCH, climb, density, drag, fly, flyAveraged, flyDirect, hitChance, holdHeight, neighborsApart, neighborsSlid, speed, stretch } from "../src/widgets/systems/_starlink";

const gap = (p: Float64Array, a: number, b: number) => Math.hypot(p[3 * a]! - p[3 * b]!, p[3 * a + 1]! - p[3 * b + 1]!, p[3 * a + 2]! - p[3 * b + 2]!);
const PAIRS: [City, City][] = [["london", "newyork"], ["tokyo", "losangeles"], ["london", "singapore"], ["singapore", "sydney"], ["london", "johannesburg"], ["newyork", "saopaulo"]];

/** The slow, obvious way: keep relaxing every link until nothing changes. */
function relaxAll(p: Float64Array, from: V3, to: V3, out: ReadonlySet<number>): number {
  const d = Float64Array.from({ length: COUNT }, (_, s) => (out.has(s) ? Infinity : groundRange(p, s, from)));
  for (let changed = true; changed; ) {
    changed = false;
    for (let s = 0; s < COUNT; s++) {
      if (d[s] === Infinity) continue;
      for (let k = 0; k < 4; k++) {
        const q = PARTNERS[4 * s + k]!;
        const via = d[s]! + gap(p, s, q);
        if (!out.has(q) && via < d[q]! - 1e-9) {
          d[q] = via;
          changed = true;
        }
      }
    }
  }
  return Math.min(...Array.from(d, (v, s) => (v === Infinity ? v : v + groundRange(p, s, to))));
}

describe("the laser mesh (mesh-routing)", () => {
  test("72 planes of 22 at 550 km, with the next satellite in the plane 1,970 km away", () => {
    expect(PLANES * PER_PLANE).toBe(1584);
    for (const t of [0, 321, 5000]) {
      const p = positions(t);
      for (let s = 0; s < COUNT; s += 7) {
        expect(Math.hypot(p[3 * s]!, p[3 * s + 1]!, p[3 * s + 2]!)).toBeCloseTo(RE + HEIGHT, 6);
        expect(gap(p, s, PARTNERS[4 * s]!)).toBeCloseTo(2 * (RE + HEIGHT) * Math.sin(Math.PI / PER_PLANE), 6);
      }
    }
    expect(2 * (RE + HEIGHT) * Math.sin(Math.PI / PER_PLANE)).toBeCloseTo(1970, 0);
  });

  test("every link has two ends, and the four partners of a satellite never change", () => {
    for (let s = 0; s < COUNT; s++) {
      expect(PARTNERS[4 * PARTNERS[4 * s]! + 1]).toBe(s);
      expect(PARTNERS[4 * PARTNERS[4 * s + 2]! + 3]).toBe(s);
    }
    // Neighbors sideways stay within a few hundred kilometers of each other all the way round.
    for (const t of [0, 1500, 4000]) {
      const p = positions(t);
      for (let s = 0; s < COUNT; s++) {
        const side = gap(p, s, PARTNERS[4 * s + 2]!);
        expect(side).toBeGreaterThan(350);
        expect(side).toBeLessThan(650);
      }
    }
  });

  test("the quickest route is the one that relaxing every link finds, with satellites missing as well", () => {
    for (const [a, b] of PAIRS)
      for (const t of [0, 250]) {
        const p = positions(t);
        const out = new Set<number>();
        for (let k = 0; k < 3; k++) {
          const r = quickest(p, CITIES[a].at, CITIES[b].at, out)!;
          expect(r.km).toBeCloseTo(relaxAll(p, CITIES[a].at, CITIES[b].at, out), 6);
          // and its length is the length of its own legs
          const legs = r.sats.slice(1).reduce((sum, s, i) => sum + gap(p, r.sats[i]!, s), 0);
          expect(groundRange(p, r.sats[0]!, CITIES[a].at) + legs + groundRange(p, r.sats.at(-1)!, CITIES[b].at)).toBeCloseTo(r.km, 6);
          out.add(r.sats[Math.floor(r.sats.length / 2)]!);
        }
      }
  });

  test("losing a satellite never makes a route quicker, and with none in view there is no route", () => {
    const p = positions(60);
    const { london, newyork } = CITIES;
    const out = new Set<number>();
    let before = 0;
    for (let k = 0; k < 40; k++) {
      const r = quickest(p, london.at, newyork.at, out);
      if (!r) break;
      expect(r.ms).toBeGreaterThanOrEqual(before);
      before = r.ms;
      out.add(r.sats[0]!);
    }
    expect(quickest(p, london.at, newyork.at, out)).toBeNull();
  });

  test("what the lesson says: London to New York beats straight glass, London to Johannesburg doesn't", () => {
    const over = (a: City, b: City) => {
      const ms: number[] = [];
      for (let t = 0; t <= 600; t += 10) ms.push(quickest(positions(t), CITIES[a].at, CITIES[b].at)!.ms);
      return { mean: ms.reduce((x, y) => x + y) / ms.length, most: Math.max(...ms), least: Math.min(...ms), glass: groundDistance(CITIES[a].at, CITIES[b].at) / (0.67 * KM_PER_MS) };
    };
    const ny = over("london", "newyork");
    expect(ny.glass).toBeCloseTo(27.7, 1);
    expect(ny.most).toBeLessThan(22.5);
    expect(ny.least).toBeGreaterThan(20.5);
    const jo = over("london", "johannesburg");
    expect(jo.glass).toBeCloseTo(45.2, 1);
    expect(jo.mean).toBeCloseTo(56, 0);
    expect(jo.least).toBeGreaterThan(jo.glass);
  });
});

describe("the coastlines", () => {
  const inside = (lon: number, lat: number, ring: readonly (readonly [number, number])[]) => {
    let c = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i]!;
      const [xj, yj] = ring[j]!;
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const land = (lat: number, lon: number) => {
    const at = (rings: typeof LAND) => rings.some((r) => inside(lon, lat, r) || inside(lon + 360, lat, r));
    return at(LAND) && !at(LAKES);
  };
  test("inland places are on land and places at sea are not", () => {
    for (const [lat, lon] of [[39.7, -105], [48.9, 2.3], [55.8, 37.6], [-15.8, -47.9], [9.1, 7.5], [28.6, 77.2], [39.9, 116.4], [-23.7, 133.9], [36.2, 138.2], [64.8, -18], [62, 129.7], [-19, 47]] as const) expect([lat, lon, land(lat, lon)]).toEqual([lat, lon, true]);
    for (const [lat, lon] of [[40, -40], [0, -25], [-20, 80], [20, -160], [15, 65], [57, 3], [40, 5], [25, -90], [58, -85], [43, 34], [42, 51], [-40, 160]] as const) expect([lat, lon, land(lat, lon)]).toEqual([lat, lon, false]);
  });
  test("a place is a unit vector in the direction its coordinates say", () => {
    expect(dot(place(0, 0), [1, 0, 0])).toBeCloseTo(1, 12);
    expect(dot(place(0, 90), [0, 1, 0])).toBeCloseTo(1, 12);
    expect(dot(place(90, 17), [0, 0, 1])).toBeCloseTo(1, 12);
  });
});

describe("letting go of a stack (stack-release)", () => {
  /** The slow way: fly two slabs separately, each straight ahead at ω × r and turning at ω, and measure between them. */
  const measure = (r: number, t: number, omega: number, tau: number) => {
    const at = (d: number) => [d, omega * d * tau] as const; // along the stack's old direction, and across it
    const [a, b] = [at(r), at(r + t)];
    const step = [b[0] - a[0], b[1] - a[1]] as const;
    const x = omega * tau;
    const normal = [Math.cos(x), Math.sin(x)] as const;
    const along = [-Math.sin(x), Math.cos(x)] as const;
    return { centers: Math.hypot(...step), apart: step[0] * normal[0] + step[1] * normal[1], slid: step[0] * along[0] + step[1] * along[1] };
  };
  test("neighbors are where flying them one by one puts them, at any turn rate and anywhere in the stack", () => {
    for (const degrees of [1, 3, 5])
      for (const r of [-3.2, 0.4, 4.1])
        for (const x of [0, 0.3, 1.05, Math.PI / 2, 2, X_TOUCH]) {
          const omega = (degrees * Math.PI) / 180;
          const m = measure(r, 0.25, omega, x / omega);
          expect(m.centers).toBeCloseTo(0.25 * stretch(x), 12);
          expect(m.apart).toBeCloseTo(neighborsApart(0.25, x), 12);
          expect(m.slid).toBeCloseTo(neighborsSlid(0.25, x), 12);
        }
  });
  test("what the lesson says: they part at once, stay apart, and touch again after 134° or 45 s, having slid 60 cm", () => {
    for (let x = 0.01; x < X_TOUCH - 0.001; x += 0.01) expect(neighborsApart(1, x)).toBeGreaterThan(1);
    expect(neighborsApart(1, X_TOUCH)).toBeCloseTo(1, 9);
    expect(Math.tan(X_TOUCH / 2)).toBeCloseTo(X_TOUCH, 8);
    expect((X_TOUCH * 180) / Math.PI).toBeCloseTo(133.6, 1);
    const omega = (3 * Math.PI) / 180;
    expect(X_TOUCH / omega).toBeCloseTo(44.5, 1);
    expect(stretch(20 * omega)).toBeCloseTo(1.45, 2);
    expect(neighborsApart(25, Math.PI / 2) - 25).toBeCloseTo(14.3, 1);
    expect(neighborsSlid(0.25, X_TOUCH)).toBeCloseTo(-0.58, 2);
  });
});

describe("thruster against drag (climb-or-fall)", () => {
  test("the lesson's worked example: about 130, 13 and 0.4 m² at 300, 210 and 135 km", () => {
    const most = (h: number) => THRUST / drag(h, 1);
    expect(most(300)).toBeGreaterThan(128);
    expect(most(300)).toBeLessThan(142);
    expect(most(210)).toBeGreaterThan(13);
    expect(most(210)).toBeLessThan(14.5);
    expect(most(135)).toBeGreaterThan(0.4);
    expect(most(135)).toBeLessThan(0.48);
  });
  test("what the lesson says of the storm: 149 of the 170 mN go on drag, and it still climbs by some 5 km a day", () => {
    expect(MASS).toBe(575);
    expect(drag(210, 8, 1.5) * 1000).toBeCloseTo(149, 0);
    expect(climb(210, 8, 1.5)).toBeCloseTo(5.3, 1);
    expect(climb(210, 8)).toBeCloseTo(18, 0);
  });
  test("the lowest height it can hold is where drag and thrust balance", () => {
    for (const area of [8, 116]) for (const thicker of [1, 1.5]) expect(drag(holdHeight(area, thicker), area, thicker)).toBeCloseTo(THRUST, 9);
    expect(holdHeight(8)).toBeLessThan(holdHeight(8, 1.5));
    expect(holdHeight(8, 1.5)).toBeLessThan(210);
    expect(holdHeight(116)).toBeGreaterThan(210);
    expect(holdHeight(116)).toBeLessThan(300);
  });
  test("the climb rate is what the energy of a circular orbit gives", () => {
    // E = −μ/2a per kilogram, and the net force puts in (F − D) v/m every second.
    const MU = 398600.4;
    for (const h of [210, 300, 500]) {
      const energy = (z: number) => (-MU / (2 * (6371 + z))) * 1e6;
      const perDay = ((THRUST - drag(h, 8)) / MASS) * speed(h) * 1000 * DAY;
      const perKm = (energy(h + 0.01) - energy(h - 0.01)) / 0.02;
      expect(climb(h, 8)).toBeCloseTo(perDay / perKm, 4);
    }
  });
  test("a climb worked out in small steps agrees with one in much smaller ones", () => {
    for (const [h0, area, thicker] of [[210, 8, 1], [210, 8, 1.5], [195, 8, 1], [300, 116, 1]] as const) {
      let h: number = h0;
      for (let t = 0; t < 10; t += 2e-5) h = Math.min(SHELL, h + climb(h, area, thicker) * 2e-5);
      const run = fly(h0, area, thicker, 10);
      expect(run.lost).toBeNull();
      expect(run.pts.at(-1)![0]).toBeCloseTo(10, 6);
      expect(Math.abs(run.pts.at(-1)![1] - h)).toBeLessThan(0.2);
    }
  });
  /** A fall worked out another way: r and the angular momentum in polar coordinates, in very small steps. Minutes. */
  const fall = (h0: number, area: number, thicker: number) => {
    const mu = 3.986004e14;
    let r = 6371e3 + h0 * 1e3;
    let up = 0;
    let L = Math.sqrt(mu * r);
    let t = 0;
    for (const dt = 0.05; r > 6371e3 + LOST * 1e3; t += dt) {
      const across = L / r;
      const v = Math.hypot(up, across);
      const a = (THRUST - 0.5 * density(r / 1e3 - 6371) * thicker * v * v * CD * area) / MASS;
      up += ((L * L) / r ** 3 - mu / r ** 2 + (a * up) / v) * dt;
      L += r * ((a * across) / v) * dt;
      r += up * dt;
    }
    return t / 60;
  };
  test("a satellite that falls follows its real path, which a second method confirms", () => {
    for (const [h0, area, thicker, minutes] of [[130, 8, 1, 26], [135, 8, 1, 35], [150, 8, 1, 89], [130, 8, 1.5, 22], [130, 116, 1, 10], [210, 116, 1, 134]] as const) {
      const run = fly(h0, area, thicker, 10);
      expect(Math.abs(run.lost! * 1440 - minutes)).toBeLessThan(1);
      expect(Math.abs(run.lost! * 1440 - fall(h0, area, thicker))).toBeLessThan(0.1);
      expect(run.pts.at(-1)).toEqual([run.lost!, LOST]);
      expect(run.pts.length).toBeLessThan(1300);
    }
  });
  test("over many laps the averaged height and the real one agree", () => {
    const [mean, real] = [flyAveraged(280, 116, 1, 10), flyDirect(280, 116, 1, 10)];
    expect(Math.abs(mean.lost! - real.lost!)).toBeLessThan(0.02 * real.lost!);
    const at = (run: typeof mean, t: number) => run.pts.find((p) => p[0] >= t)![1];
    for (const t of [0.25, 0.5, 0.75, 1]) expect(Math.abs(at(mean, t) - at(real, t))).toBeLessThan(4);
  });
  test("the air thins all the way up", () => {
    for (let h = 111; h < 600; h += 1) expect(density(h)).toBeLessThan(density(h - 1));
  });
});

describe("the odds of a collision (close-approach)", () => {
  /** The bell curve added up over the disk, ring by ring. */
  const added = (d: number, sigma: number) => {
    let p = 0;
    const [rings, turns] = [120, 240];
    for (let i = 0; i < rings; i++)
      for (let k = 0; k < turns; k++) {
        const r = (TARGET * (i + 0.5)) / rings;
        const a = (2 * Math.PI * (k + 0.5)) / turns;
        const [x, y] = [r * Math.cos(a) - d, r * Math.sin(a)];
        p += (Math.exp(-(x * x + y * y) / (2 * sigma * sigma)) / (2 * Math.PI * sigma * sigma)) * r * (TARGET / rings) * ((2 * Math.PI) / turns);
      }
    return p;
  };
  test("taking the density at the center of the disk is good to 15% as long as R is much smaller than σ and Rd less than σ²", () => {
    for (const [d, sigma, within] of [[0, 100, 0.01], [500, 200, 0.01], [500, 1000, 0.001], [500, 10000, 0.001], [500, 100, 0.08], [660, 100, 0.15]] as const) expect(Math.abs(hitChance(d, sigma) / added(d, sigma) - 1)).toBeLessThan(within);
  });
  test("what the lesson says about a miss of 500 m", () => {
    expect(hitChance(500, 100)).toBeCloseTo(4.2e-8, 9);
    expect(hitChance(400, 100)).toBeCloseTo(3.8e-6, 7);
    expect(hitChance(500, 200)).toBeCloseTo(1.24e-4, 6);
    expect(hitChance(500, 1000)).toBeCloseTo(9.9e-5, 6);
    expect(hitChance(500, 10000)).toBeCloseTo(1.12e-6, 8);
    // The worst uncertainty is d/√2.
    const worst = 500 / Math.SQRT2;
    for (const f of [0.8, 0.95, 1.05, 1.25]) expect(hitChance(500, worst * f)).toBeLessThan(hitChance(500, worst));
  });
});
