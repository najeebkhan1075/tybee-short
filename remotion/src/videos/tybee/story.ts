// Tybee Island lost hydrogen bomb — 5 Feb 1958.
// Timed to voice/words.json (201 words, 59.424 s, 17 sentences, TTS speed 135).
// TOTAL 1783 f = 59.4 s at 30 fps. Cuts on sentence starts.
// Layout: beach town z<-14, sand z -12..16, sea (Wassaw Sound) z>16,
// splash point (6,34), lighthouse (-34,-6), analogy pond at PARK.
export const FPS = 30;
export const TOTAL = 1783;
export const D0 = 0.0;
export const PARK: V3 = [70, D0, -75];
export const POND_AT: V3 = [70, D0, -75];
export const SPLASH_AT: V3 = [6, D0, 34];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

export const COLLIDE = 14.7;      // "slammed" 14.816
export const PLUNGE = 18.4;       // "plunged" 18.503
export const LEVEL = 20.9;        // "level" 21.21
export const RELEASE = 27.3;      // "let it go" 26.997-27.392
export const SPLASH = 28.35;      // bomb hits the sea, just after "Sound."
export const LUCKILY = 28.499;
export const UNLUCKY = 30.322;
export const KEYS = 36.5;         // "keys" 36.605
export const SEARCH = 40.476;
export const NOTHING = 43.476;
export const DECLARED = 44.861;
export const CAPSULE = 47.232;
export const TODAY = 52.342;

/** bomber x: crosses sky shots 2-4 */
export const bomberXAt = (tau: number) => -26 + clamp01((tau - 6.878) / (RELEASE - 6.878)) * 44;
/** bomber altitude: cruise 30, plunge to 17 after collision, wrestled level, climbs a touch */
export const bomberYAt = (tau: number) => {
  if (tau < PLUNGE) return 30;
  const down = smooth((tau - PLUNGE) / 1.6), up = smooth((tau - LEVEL) / 2.2);
  return 30 - down * 13 + up * 7;
};
export const bomberRollAt = (tau: number) => {
  const hit = smooth((tau - COLLIDE) / 0.4) * (1 - smooth((tau - LEVEL) / 1.8));
  return hit * 0.38 + Math.sin(tau * 0.6) * 0.012;
};
/** bomb fall release -> splash; -1 in bay */
export const bombFallAt = (tau: number) => (tau < RELEASE ? -1 : clamp01((tau - RELEASE) / (SPLASH - RELEASE)));
/** splash envelope */
export const splashAt = (tau: number) => { const u = (tau - SPLASH) / 2.4; return u < 0 || u >= 1 ? 0 : Math.sin(Math.min(1, u) * Math.PI) ** 0.7; };
/** sinking bomb depth (shot 5-6 underwater): y from -1 to -9 */
export const sinkYAt = (tau: number) => -1.2 - smooth((tau - LUCKILY) / 6.5) * 7.5;

export type Light = "day" | "golden";
export type Crowd = "beach" | "crew" | "none" | "search" | "tourists";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 206, light: "golden", crowd: "beach", tau: (t) => t },              // hook: beach today, bomb somewhere under sound
  { id: 2, a: 206, b: 414, light: "day", crowd: "crew", tau: (t) => t },                // setting: B-47 over Atlantic with Mark 15
  { id: 3, a: 414, b: 645, light: "day", crowd: "crew", tau: (t) => t },                // collision, parachute, plunge, level
  { id: 4, a: 645, b: 855, light: "day", crowd: "none", tau: (t) => t },                // cannot land, release into Wassaw Sound, splash
  { id: 5, a: 855, b: 976, light: "day", crowd: "none", tau: (t) => t },                // deadpan: did not explode, did not float (sinking)
  { id: 6, a: 976, b: 1214, light: "golden", crowd: "none", tau: (t) => t },            // keys in muddy pond analogy
  { id: 7, a: 1214, b: 1346, light: "day", crowd: "search", tau: (t) => t },            // divers, sonar boats, blimp
  { id: 8, a: 1346, b: 1417, light: "day", crowd: "search", tau: (t) => t },            // found nothing, declared lost
  { id: 9, a: 1417, b: 1570, light: "day", crowd: "search", tau: (t) => t },            // capsule never inside, 400 lb explosives (bomb in silt)
  { id: 10, a: 1570, b: TOTAL, light: "golden", crowd: "tourists", tau: (t) => t },     // callback: families swim/fish, bomb sleeping in mud
];
export const XFADE: Record<number, number> = { 2: 8, 6: 8, 7: 8, 10: 8 };
export const FLASH_AT = 206;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera (bridge grammar: glides 18-40 f, creeping holds, rolls) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });

const S1a = (f: number) => dolly([24, 14, 62], [-14, 5, -8], pushK(f, 0, 0.0022), { fov: 48 });
const S1b = (f: number) => dolly([15, 6.5, 44], [-4, 2.5, 2], pushK(f, 100, 0.0018, 0.004, 28), { fov: 44, roll: -0.04 });
const S2a = (f: number) => dolly([-40, 24, -66], [-20, 29.5, 0], pushK(f, 206, 0.002), { fov: 44 });
const S2b = (f: number) => dolly([-26, 26, -58], [-12, 29.5, 0], pushK(f, 300, 0.002), { fov: 42, roll: 0.035 });
const S3a = (f: number) => dolly([-18, 24, -68], [-4, 27, 0], pushK(f, 414, 0.0022), { fov: 44 });
const S3b = (f: number) => dolly([-4, 16, -66], [7, 20, 0], pushK(f, 540, 0.002), { fov: 44, roll: -0.04 });
const S4a = (f: number) => dolly([-2, 19, -62], [13, 22, 10], pushK(f, 645, 0.002), { fov: 44 });
const S4b = (f: number) => { const u = clamp01((T(f) - RELEASE) / (SPLASH - RELEASE));
  const bx = 18 - u * 12, by = 24 - u * u * 23;
  return dolly([bx - 20, by + 9, -42], [bx, Math.max(1, by), 30], pushK(f, 800, 0.0015), { fov: 44, roll: 0.04 }); };
const S5a = (f: number) => dolly([-8, -2, 8], [6, -5, 34], pushK(f, 855, 0.002), { fov: 44 });
const S5b = (f: number) => dolly([16, -4, 12], [6, -7, 34], pushK(f, 915, 0.002), { fov: 42, roll: -0.035 });
const S6a = (f: number) => dolly([POND_AT[0] - 3.6, D0 + 3.4, POND_AT[2] - 10.5], [POND_AT[0] - 0.4, D0 + 0.7, POND_AT[2] - 2.5], pushK(f, 976, 0.0012), { fov: 40 });
const S6b = (f: number) => dolly([POND_AT[0] + 3.8, D0 + 3.2, POND_AT[2] - 10], [POND_AT[0] - 0.2, D0 + 0.7, POND_AT[2] - 2.5], pushK(f, 1090, 0.0015), { fov: 42, roll: 0.035 });
const S7a = (f: number) => dolly([26, 10, 70], [0, 5, 32], pushK(f, 1214, 0.002), { fov: 46 });
const S8a = (f: number) => dolly([-30, 9, 68], [3, 4, 32], pushK(f, 1346, 0.0022), { fov: 44, roll: -0.035 });
const S9a = (f: number) => dolly([-6, -3, 10], [6, -8, 34], pushK(f, 1417, 0.0018), { fov: 42 });
const S9b = (f: number) => dolly([15, -5, 14], [6, -8.5, 34], pushK(f, 1490, 0.002), { fov: 40, roll: 0.035 });
const S10a = (f: number) => zoom([30, 16, 64], [-6, 4, -4], 46, pushK(f, 1570, 0.0016));
const S10b = (f: number) => dolly([14, 6, 42], [-2, 2, 4], pushK(f, 1670, 0.002), { fov: 42, roll: -0.035 });

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1a }, { f: 100, dur: 28, s: S1b }],
  2: [{ f: 206, s: S2a }, { f: 300, dur: 28, s: S2b }],
  3: [{ f: 414, s: S3a }, { f: 540, dur: 28, s: S3b }],
  4: [{ f: 645, s: S4a }, { f: 800, dur: 20, s: S4b }],
  5: [{ f: 855, s: S5a }, { f: 915, dur: 24, s: S5b }],
  6: [{ f: 976, s: S6a }, { f: 1090, dur: 28, s: S6b }],
  7: [{ f: 1214, s: S7a }],
  8: [{ f: 1346, s: S8a }],
  9: [{ f: 1417, s: S9a }, { f: 1490, dur: 26, s: S9b }],
  10: [{ f: 1570, s: S10a }, { f: 1670, dur: 26, s: S10b }],
};

const KICKS: [number, number][] = [[COLLIDE, 1.2], [SPLASH, 0.7]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
  { f: 0, cInf: 0 },
  { f: 100, dur: 28, cInf: 10, focus: () => [0, 2, 12] },
  { f: 206, cInf: 8, focus: () => [-16, 30, 0] },
  { f: 414, cInf: 10, focus: () => [0, 28, 0] },
  { f: 645, cInf: 8, focus: () => [14, 24, 6] },
  { f: 855, cInf: 12, focus: () => [6, -5, 34] },
  { f: 976, cInf: 7 },
  { f: 1214, cInf: 0 },
  { f: 1417, cInf: 12, focus: () => [6, -8, 34] },
  { f: 1570, cInf: 0 },
  { f: 1670, dur: 26, cInf: 10, focus: () => [0, 2, 18] },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [
  { a: 0, b: 206, kit: "tree_oak", pos: [26, D0, -14], s: 9 },
  { a: 1570, b: TOTAL, kit: "tree_oak", pos: [28, D0, -16], s: 9 },
];
