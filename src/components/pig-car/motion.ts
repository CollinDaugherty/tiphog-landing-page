/**
 * Small keyframe and spring helpers that mirror SwiftUI's KeyframeAnimator, so the
 * numbers in PigCar.astro can match the iOS app's one for one.
 */

export type Ease = (progress: number) => number;

/** Solves a CSS-style cubic bezier curve. */
export function bezier(x1: number, y1: number, x2: number, y2: number): Ease {
  const curve = (a: number, b: number, t: number) =>
    3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    for (let i = 0; i < 24; i++) {
      const middle = (low + high) / 2;
      if (curve(x1, x2, middle) < x) low = middle;
      else high = middle;
    }
    return curve(y1, y2, (low + high) / 2);
  };
}

export const linear: Ease = (t) => t;
export const easeIn = bezier(0.42, 0, 1, 1);
export const easeOut = bezier(0, 0, 0.58, 1);
export const easeInOut = bezier(0.42, 0, 0.58, 1);
/** Speeds up the whole way down, like a dropped object. */
export const gravity = bezier(0.55, 0.085, 0.68, 0.53);
/** SwiftUI's CubicKeyframe, for a move that starts and ends at rest. */
export const cubic: Ease = (t) => t * t * (3 - 2 * t);

/** SwiftUI's Spring(duration:bounce:), as the distance covered after `t` seconds. */
export function spring(duration: number, bounce: number): Ease {
  const omega = (2 * Math.PI) / duration;
  const damping = 1 - bounce;
  if (damping >= 1) return (t) => 1 - Math.exp(-omega * t) * (1 + omega * t);
  const wave = omega * Math.sqrt(1 - damping * damping);
  return (t) =>
    1 -
    Math.exp(-damping * omega * t) *
      (Math.cos(wave * t) + ((damping * omega) / wave) * Math.sin(wave * t));
}

interface Segment {
  start: number;
  duration: number;
  from: number;
  to: number;
  progress: (seconds: number) => number;
}

/** One animated value: a list of moves, played one after another. Times in seconds. */
export class Track {
  duration = 0;
  private segments: Segment[] = [];

  constructor(private value: number) {}

  /** Moves to `to` over `duration`. */
  move(to: number, duration: number, ease: Ease = linear): this {
    return this.add(to, duration, (t) => ease(t / duration));
  }

  /** Stays put for `duration`. */
  hold(duration: number): this {
    return this.add(this.value, duration, () => 1);
  }

  /** Springs to `to`, cut off after `duration`. */
  spring(to: number, duration: number, shape: Ease): this {
    return this.add(to, duration, shape);
  }

  private add(to: number, duration: number, progress: Ease): this {
    if (duration <= 0) return this;
    this.segments.push({ start: this.duration, duration, from: this.value, to, progress });
    this.duration += duration;
    this.value = to;
    return this;
  }

  at(seconds: number): number {
    const segment = this.segments.find((s) => seconds < s.start + s.duration);
    if (!segment) return this.value;
    const t = Math.max(0, seconds - segment.start);
    return segment.from + (segment.to - segment.from) * segment.progress(t);
  }

  /** The moments worth a keyframe: 60 a second while moving, only the ends of a hold. */
  times(): number[] {
    return this.segments.flatMap(({ start, duration, from, to }) => {
      const steps = from === to ? 1 : Math.ceil(duration * 60);
      return Array.from({ length: steps }, (_, i) => start + (duration * i) / steps);
    });
  }
}

/** Plays `tracks` together on `element`, turning their values into styles. */
export function play(
  element: Element,
  tracks: Track[],
  style: (...values: number[]) => Keyframe,
): Animation {
  const duration = Math.max(...tracks.map((track) => track.duration));
  const times = [...new Set([...tracks.flatMap((track) => track.times()), duration])].sort(
    (a, b) => a - b,
  );
  const frames = times.map((time) => ({
    ...style(...tracks.map((track) => track.at(time))),
    offset: Math.min(1, time / duration),
  }));
  return element.animate(frames, { duration: duration * 1000 });
}
