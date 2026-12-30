export {};
const root = document.documentElement;
root.classList.add('enhanced');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Only queue content below the initial viewport. In particular, don't animate
// the section the browser has already brought into view on a restored page.
if (!reduced.matches && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.replace('waiting', 'arriving');
    }
  });

  const belowFold = Array.from(targets).filter(
    node =>
      node.getBoundingClientRect().top >= innerHeight &&
      !node.matches(':focus-within')
  );
  for (const node of belowFold) {
    node.classList.add('waiting');
    observer.observe(node);
    // Interaction takes priority, even if the visitor tabs straight to the demo.
    node.addEventListener(
      'focusin',
      () => {
        observer.unobserve(node);
        node.classList.remove('waiting', 'arriving');
      },
      { once: true }
    );
  }
  reduced.addEventListener(
    'change',
    () => {
      observer.disconnect();
      for (const node of belowFold)
        node.classList.remove('waiting', 'arriving');
    },
    { once: true }
  );
}

function trackHero(hero: HTMLElement) {
  let frame = 0;
  let travel = -1;
  function paint() {
    frame = 0;
    // Hold at the top, then fade the heading as it approaches the edge.
    const t = Math.min(
      1,
      Math.max(0, (scrollY / hero.offsetHeight - 0.06) / 0.58)
    );
    if (t !== travel) {
      travel = t;
      hero.style.setProperty('--travel', String(t * t * (3 - 2 * t)));
    }
  }
  function update() {
    if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  reduced.addEventListener('change', update);
  update();
}

const hero = document.querySelector<HTMLElement>('.hero');
if (hero) trackHero(hero);
function skipIntro() {
  root.classList.remove('intro');
}
document.addEventListener('focusin', skipIntro, { once: true });
window.addEventListener('pagehide', skipIntro, { once: true });
reduced.addEventListener('change', skipIntro, { once: true });

document.querySelectorAll<HTMLButtonElement>('.copy-email').forEach(button => {
  let reset: ReturnType<typeof setTimeout>;
  button.addEventListener('click', async () => {
    const status = button.parentElement?.querySelector('.copy-status');
    if (!status) return;
    clearTimeout(reset);
    button.classList.remove('is-copied');
    try {
      await navigator.clipboard.writeText(button.dataset.email ?? '');
      status.textContent = 'Email copied.';
      button.classList.add('is-copied');
    } catch {
      status.textContent = 'Select the email address to copy it.';
    }
    reset = setTimeout(() => {
      status.textContent = '';
      button.classList.remove('is-copied');
    }, 5000);
  });
});
