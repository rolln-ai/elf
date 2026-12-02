// The climb: moves what Climb.astro already drew. The walkers go up the
// ridge as the page scrolls, the walked trail fills in behind them, the sun
// comes up where the clock is, and a stone settles on the cairn at the top.
// Transform and opacity only. One passive scroll listener, bound only while
// the ridge is near the screen; frames run only while something is moving.
// With reduced motion this file does nothing and the still picture stays.

const el = document.querySelector<HTMLElement>('[data-climb="on"]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

if (el && 'IntersectionObserver' in window) {
  const q = <T extends Element>(s: string) => el.querySelector<T>(s);
  const walkers = q<HTMLElement>('[data-climb-walkers]');
  const walked = q<HTMLElement>('[data-climb-walked]');
  const walkedInner = q<HTMLElement>('[data-climb-walked-inner]');
  const sun = q<HTMLElement>('[data-climb-sun]');
  const far = q<SVGElement>('[data-climb-far]');
  const stepA = q<SVGElement>('[data-climb-step="a"]');
  const stepB = q<SVGElement>('[data-climb-step="b"]');
  const signs = [...el.querySelectorAll<HTMLElement>('[data-climb-sign]')];
  const touch = matchMedia('(pointer: coarse)');
  const front = q<HTMLElement>('.climb__front');
  const band = document.querySelector<HTMLElement>('[data-band]');
  const ridge = (el.dataset.ridge || '').split(' ').map((p) => p.split(',').map(Number) as [number, number]);

  /** Ridge height (0 to 200) at x (0 to 1000). */
  const ridgeY = (x: number) => {
    for (let i = 1; i < ridge.length; i++) {
      const [x0, y0] = ridge[i - 1];
      const [x1, y1] = ridge[i];
      if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
    return ridge[ridge.length - 1][1];
  };
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  let live = false;
  let near = false;
  let frame = 0;
  let shown = -1; // progress on screen, 0 (trailhead) to 1 (the top)
  // Measured on start and on resize, never in the frame loop.
  let w = 0; // ridge width in px
  let h = 0; // ridge height in px
  let park = 0; // the walkers' resting x, in px
  let start = 0; // the trailhead x, in px
  let parkY = 0;
  let sunSize = 0;
  let home = 0; // where the ridge top sits on the page, in px from the top of the document
  let posts: number[] = []; // each signpost's x, in px
  let last = 0; // time of the last frame
  let clock = 0;
  let light = '';
  const sunY = sun ? sun.style.getPropertyValue('--sun-y') : '';

  function measure() {
    if (!front || !walkers) return;
    w = front.offsetWidth;
    h = front.offsetHeight;
    park = walkers.offsetLeft;
    start = Math.min(w - 28, w * 0.955);
    parkY = (ridgeY((park / w) * 1000) / 200) * h;
    sunSize = sun ? sun.offsetWidth : 0;
    home = front.getBoundingClientRect().top + window.scrollY;
    posts = signs.map((s) => s.offsetLeft);
  }

  /**
   * Where the scroll says the walkers are: 0 at the trailhead, 1 at the top.
   * The walk starts as the ridge comes in at the bottom of the screen, or, on a
   * tall screen that already shows the ridge, at the top of the page. It ends
   * when the ridge is well up the screen. Phones get a longer walk, so it
   * lasts through a flick.
   */
  function target() {
    if (!front) return 1;
    const top = front.getBoundingClientRect().top;
    const vh = window.innerHeight;
    const from = Math.min(vh * 0.97, home);
    const span = Math.max(120, Math.min(vh * (w < 700 ? 0.8 : 0.56), from - vh * 0.12));
    return clamp((from - top) / span);
  }

  /** The sun stands where the band's light is (site.ts places that by the clock). Placed, not animated. */
  function placeSun() {
    if (!sun || !band) return;
    const at = band.style.getPropertyValue('--light');
    if (!at || at === light) return;
    light = at;
    sun.style.setProperty('--sun-x', at);
    sun.style.setProperty('--sun-y', ridgeY(parseFloat(at) * 10).toFixed(1));
  }

  function draw(p: number) {
    if (!walkers || !walked || !walkedInner) return;
    const x = start + (park - start) * p;
    const y = (ridgeY((x / w) * 1000) / 200) * h;
    // A small step up over each post's dot, so the walkers go past the signposts and not through them.
    let hop = 0;
    for (const s of posts) hop = Math.max(hop, 1 - Math.abs(x - s) / 16);
    hop = hop > 0 ? 3 * hop * hop * (3 - 2 * hop) : 0;
    walkers.style.transform = `translate3d(${(x - park).toFixed(1)}px,${(y - parkY - hop).toFixed(1)}px,0)`;
    signs.forEach((s, i) => s.classList.toggle('is-passed', p > 0.985 || x <= posts[i] + 2));
    // The walked trail is a window that opens from the trailhead to the walkers.
    walked.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    walkedInner.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
    // A step every 13 px of ground.
    const odd = Math.floor(x / 13) % 2 === 1;
    if (stepA && stepB) {
      stepA.style.opacity = odd ? '0' : '1';
      stepB.style.opacity = odd ? '1' : '0';
    }
    if (sun) {
      const up = ease(clamp(p * 1.15));
      sun.style.transform = `translate3d(0,${((1 - up) * sunSize * 0.8).toFixed(1)}px,0)`;
    }
    if (far) far.style.transform = `translate3d(0,${((1 - p) * 14).toFixed(1)}px,0)`;
    el!.classList.toggle('is-arrived', p > 0.985);
  }

  function tick(now: number) {
    frame = 0;
    if (!live) return;
    const goal = target();
    // Ease toward the scroll position so a mouse wheel's jumps read as walking.
    // Time-based, so 60 and 120 Hz screens settle alike; shorter under a finger,
    // where the scroll is already smooth and lag reads as falling behind.
    const dt = last ? Math.min(64, now - last) : 16.7;
    last = now;
    const k = 1 - Math.exp(-dt / (touch.matches ? 38 : 95));
    shown = shown < 0 ? goal : shown + (goal - shown) * k;
    if (Math.abs(goal - shown) < 0.0015) shown = goal;
    draw(shown);
    if (shown !== goal) frame = requestAnimationFrame(tick);
    else last = 0;
  }
  const request = () => {
    if (!frame && live) frame = requestAnimationFrame(tick);
  };
  const onResize = () => {
    measure();
    shown = -1;
    request();
  };

  function listen(on: boolean) {
    if (on === near) return;
    near = on;
    if (on) {
      measure();
      placeSun();
      window.addEventListener('scroll', request, { passive: true });
      request();
    } else {
      window.removeEventListener('scroll', request);
    }
  }

  const io = new IntersectionObserver(([e]) => listen(live && e.isIntersecting), { rootMargin: '25% 0px 25% 0px' });

  function go() {
    if (live) return;
    live = true;
    measure();
    el!.classList.add('is-live');
    shown = -1;
    io.observe(el!);
    window.addEventListener('resize', onResize, { passive: true });
    // The clock moves the band's light once a minute; follow it while in view.
    clock = window.setInterval(() => near && placeSun(), 60_000);
  }
  function stop() {
    if (!live) return;
    live = false;
    io.disconnect();
    listen(false);
    window.removeEventListener('resize', onResize);
    clearInterval(clock);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    signs.forEach((s) => s.classList.remove('is-passed'));
    el!.classList.remove('is-live', 'is-arrived');
    [walkers, walked, walkedInner, sun, far].forEach((n) => n?.style.removeProperty('transform'));
    [stepA, stepB].forEach((n) => n?.style.removeProperty('opacity'));
    // Back to the still picture: the sun where the page drew it.
    if (sun) {
      sun.style.removeProperty('--sun-x');
      sun.style.setProperty('--sun-y', sunY);
    }
    light = '';
  }

  const sync = () => (reduce.matches ? stop() : go());
  reduce.addEventListener('change', sync);
  sync();
}
