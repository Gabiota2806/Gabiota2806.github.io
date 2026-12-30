import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeMatchMedia: gsap.MatchMedia | null = null;
let activeAbort: AbortController | null = null;
let toastTimer: number | null = null;
let lifecycleBound = false;

// Ensambla la dirección y el esquema solo en memoria al interactuar (0 texto plano en HTML/DOM).
const EMAIL_CODES = [
  103, 97, 98, 114, 105, 101, 108, 112, 50, 56, 48, 54, 64,
  103, 109, 97, 105, 108, 46, 99, 111, 109,
];
const MAIL_SCHEME_CODES = [109, 97, 105, 108, 116, 111, 58];

function resolveContactEmail(): string {
  return String.fromCharCode(...EMAIL_CODES);
}

function buildMailUrl(): string {
  return `${String.fromCharCode(...MAIL_SCHEME_CODES)}${resolveContactEmail()}`;
}

function formatEsArNumber(value: number): string {
  return Math.round(value).toLocaleString('es-AR');
}

function showCopyToast(): void {
  const toast = document.getElementById('copy-toast');
  if (!toast) return;

  if (toastTimer !== null) {
    window.clearTimeout(toastTimer);
    toastTimer = null;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.killTweensOf(toast);

  if (reduced) {
    toast.style.opacity = '1';
    toast.style.visibility = 'visible';
    toast.style.transform = 'translate3d(0, 0, 0) scale(1)';
  } else {
    gsap.fromTo(
      toast,
      { autoAlpha: 0, y: 16, scale: 0.95 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.32,
        ease: 'power3.out',
        force3D: true,
      },
    );
  }

  toastTimer = window.setTimeout(() => {
    if (reduced) {
      toast.style.opacity = '0';
      toast.style.visibility = 'hidden';
    } else {
      gsap.to(toast, {
        autoAlpha: 0,
        y: 12,
        scale: 0.96,
        duration: 0.24,
        ease: 'power2.in',
        force3D: true,
      });
    }
    toastTimer = null;
  }, 2400);
}

function setupThemeToggle(signal: AbortSignal): void {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const syncAria = () => {
    const isDark = document.documentElement.classList.contains('dark');
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
    );
  };

  syncAria();

  btn.addEventListener(
    'click',
    () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      syncAria();

      const iconWrap = btn.querySelector<HTMLElement>('[data-theme-icon]');
      if (
        iconWrap &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        gsap.fromTo(
          iconWrap,
          { rotate: -40, scale: 0.78 },
          { rotate: 0, scale: 1, duration: 0.32, ease: 'back.out(1.8)', force3D: true },
        );
      }
    },
    { signal },
  );
}

function setupCopyEmail(signal: AbortSignal): void {
  document.querySelectorAll<HTMLElement>('[data-copy-email]').forEach((el) => {
    el.addEventListener(
      'click',
      async () => {
        const email = resolveContactEmail();
        const label = el.querySelector<HTMLElement>('[data-copy-label]');

        try {
          await navigator.clipboard.writeText(email);
          showCopyToast();
          if (label) {
            const prev = label.textContent;
            label.textContent = '¡Copiado!';
            window.setTimeout(() => {
              label.textContent = prev || 'Copiar email';
            }, 2000);
          }
        } catch {
          window.location.href = buildMailUrl();
        }
      },
      { signal },
    );
  });
}

function setupOpenMail(signal: AbortSignal): void {
  document.querySelectorAll<HTMLElement>('[data-open-mail]').forEach((el) => {
    el.addEventListener(
      'click',
      () => {
        window.location.href = buildMailUrl();
      },
      { signal },
    );
  });
}

function setupSpotlightCards(signal: AbortSignal): void {
  if (
    !window.matchMedia('(pointer: fine)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  document.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;

        if (rafId !== 0) return;
        rafId = window.requestAnimationFrame(() => {
          card.style.setProperty('--spot-x', `${lastX}px`);
          card.style.setProperty('--spot-y', `${lastY}px`);
          card.style.setProperty('--spot-opacity', '1');
          rafId = 0;
        });
      },
      { signal, passive: true },
    );

    card.addEventListener(
      'pointerleave',
      () => {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        card.style.setProperty('--spot-opacity', '0');
      },
      { signal, passive: true },
    );

    signal.addEventListener(
      'abort',
      () => {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { once: true },
    );
  });
}

function setupProjectFilters(signal: AbortSignal): void {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-project-filter]'),
  );
  const cards = Array.from(
    document.querySelectorAll<HTMLElement>('[data-project-card]'),
  );
  if (buttons.length === 0 || cards.length === 0) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentFilter = 'all';

  buttons.forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const nextFilter = btn.getAttribute('data-project-filter') || 'all';
        if (nextFilter === currentFilter) return;
        currentFilter = nextFilter;

        buttons.forEach((b) => {
          const isActive =
            (b.getAttribute('data-project-filter') || 'all') === nextFilter;
          b.setAttribute('aria-pressed', String(isActive));
          b.dataset.active = String(isActive);
        });

        const matching: HTMLElement[] = [];
        const nonMatching: HTMLElement[] = [];

        cards.forEach((card) => {
          const vis = card.getAttribute('data-project-visibility') || '';
          const match = nextFilter === 'all' || vis === nextFilter;
          if (match) matching.push(card);
          else nonMatching.push(card);
        });

        const applyVisibilityAndReveal = () => {
          nonMatching.forEach((c) => {
            c.hidden = true;
          });
          matching.forEach((c) => {
            c.hidden = false;
          });

          if (reduced) {
            matching.forEach((c) => {
              c.style.opacity = '1';
              c.style.transform = 'none';
            });
          } else {
            gsap.fromTo(
              matching,
              { opacity: 0, y: 16, scale: 0.96 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power3.out',
                force3D: true,
                overwrite: 'auto',
              },
            );
          }

          ScrollTrigger.refresh();
        };

        const visibleToHide = nonMatching.filter((c) => !c.hidden);
        if (reduced || visibleToHide.length === 0) {
          applyVisibilityAndReveal();
        } else {
          gsap.to(visibleToHide, {
            opacity: 0,
            y: 10,
            scale: 0.96,
            duration: 0.2,
            ease: 'power2.in',
            force3D: true,
            overwrite: 'auto',
            onComplete: applyVisibilityAndReveal,
          });
        }
      },
      { signal },
    );
  });
}

function setupStackFilters(signal: AbortSignal): void {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-stack-filter]'),
  );
  const cards = Array.from(
    document.querySelectorAll<HTMLElement>('[data-stack-card]'),
  );
  if (buttons.length === 0 || cards.length === 0) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  buttons.forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const selected = btn.getAttribute('data-stack-filter') || 'all';
        buttons.forEach((b) => {
          const active =
            (b.getAttribute('data-stack-filter') || 'all') === selected;
          b.setAttribute('aria-pressed', String(active));
          b.dataset.active = String(active);
        });

        cards.forEach((card) => {
          const projects = (card.getAttribute('data-stack-projects') || '')
            .split('|')
            .map((p) => p.trim());
          const match = selected === 'all' || projects.includes(selected);
          card.dataset.highlighted = String(selected !== 'all' && match);

          if (reduced) {
            card.style.opacity = match ? '1' : '0.4';
          } else {
            gsap.to(card, {
              opacity: match ? 1 : 0.36,
              scale: selected !== 'all' && match ? 1.015 : match ? 1 : 0.98,
              duration: 0.28,
              ease: 'power2.out',
              force3D: true,
              overwrite: 'auto',
            });
          }
        });
      },
      { signal },
    );
  });
}

interface GalleryEntry {
  src: string;
  alt: string;
  caption: string;
}

function setupGalleryLightbox(signal: AbortSignal): void {
  const dialog = document.getElementById('gallery-lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (
    !(dialog instanceof HTMLDialogElement) ||
    !(img instanceof HTMLImageElement) ||
    !caption
  ) {
    return;
  }

  const openers = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-gallery-open]'),
  );
  const thumbs = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-gallery-thumb]'),
  );

  if (openers.length === 0) return;

  const items: GalleryEntry[] = openers.map((btn) => ({
    src: btn.getAttribute('data-gallery-src') || '',
    alt: btn.getAttribute('data-gallery-alt') || '',
    caption: btn.getAttribute('data-gallery-caption') || '',
  }));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let isClosing = false;

  const syncThumbs = (index: number) => {
    thumbs.forEach((thumb, i) => {
      const active = i === index;
      thumb.dataset.active = String(active);
      thumb.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  const renderSlide = (index: number, animate = false) => {
    const safeIndex = (index + items.length) % items.length;
    currentIndex = safeIndex;
    const item = items[safeIndex];
    if (!item) return;

    const applyContent = () => {
      img.src = item.src;
      img.alt = item.alt;
      caption.textContent = item.caption;
      if (counter) {
        counter.textContent = `${safeIndex + 1} / ${items.length}`;
      }
      syncThumbs(safeIndex);
    };

    if (!animate || reduced) {
      applyContent();
      return;
    }

    gsap.killTweensOf(img);
    gsap.to(img, {
      opacity: 0,
      scale: 0.985,
      duration: 0.14,
      ease: 'power2.in',
      force3D: true,
      onComplete: () => {
        applyContent();
        gsap.fromTo(
          img,
          { opacity: 0, scale: 1.015 },
          { opacity: 1, scale: 1, duration: 0.22, ease: 'power3.out', force3D: true },
        );
      },
    });
  };

  const openAt = (index: number) => {
    isClosing = false;
    renderSlide(index, false);
    if (!dialog.open) {
      dialog.showModal();
    }
    if (!reduced) {
      gsap.killTweensOf(dialog);
      gsap.fromTo(
        dialog,
        { opacity: 0, scale: 0.95, y: 16 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.28,
          ease: 'power3.out',
          force3D: true,
        },
      );
    }
  };

  const closeAnimated = () => {
    if (!dialog.open || isClosing) return;
    if (reduced) {
      dialog.close();
      return;
    }
    isClosing = true;
    gsap.killTweensOf(dialog);
    gsap.to(dialog, {
      opacity: 0,
      scale: 0.95,
      y: 12,
      duration: 0.18,
      ease: 'power2.in',
      force3D: true,
      onComplete: () => {
        dialog.close();
        gsap.set(dialog, { clearProps: 'opacity,transform' });
        isClosing = false;
      },
    });
  };

  openers.forEach((btn, idx) => {
    btn.addEventListener('click', () => openAt(idx), { signal });
  });

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => renderSlide(idx, true), { signal });
  });

  prevBtn?.addEventListener('click', () => renderSlide(currentIndex - 1, true), {
    signal,
  });
  nextBtn?.addEventListener('click', () => renderSlide(currentIndex + 1, true), {
    signal,
  });
  closeBtn?.addEventListener('click', closeAnimated, { signal });

  dialog.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      closeAnimated();
    },
    { signal },
  );

  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) {
        closeAnimated();
      }
    },
    { signal },
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderSlide(currentIndex - 1, true);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderSlide(currentIndex + 1, true);
      }
    },
    { signal },
  );
}

function setupScrollMotion(): void {
  activeMatchMedia = gsap.matchMedia();

  activeMatchMedia.add('(prefers-reduced-motion: no-preference)', () => {
    // M03: Barra de progreso de lectura (solo scaleX GPU)
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      gsap.set(progressBar, { scaleX: 0, force3D: true });
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1,
        },
      });
    }

    // M03: Navbar inteligente (se oculta al bajar, reaparece al subir)
    const header = document.getElementById('site-header');
    if (header) {
      let headerHidden = false;
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          header.dataset.scrolled = String(y > 24);
          const hasFocus = header.matches(':focus-within');
          const hasModal = Boolean(document.querySelector('dialog[open]'));

          if (y > 96 && self.direction === 1 && !hasFocus && !hasModal) {
            if (!headerHidden) {
              headerHidden = true;
              gsap.to(header, {
                yPercent: -108,
                opacity: 0,
                duration: 0.28,
                ease: 'power2.out',
                force3D: true,
                overwrite: 'auto',
              });
            }
          } else if (self.direction === -1 || y <= 96 || hasFocus) {
            if (headerHidden) {
              headerHidden = false;
              gsap.to(header, {
                yPercent: 0,
                opacity: 1,
                duration: 0.3,
                ease: 'power3.out',
                force3D: true,
                overwrite: 'auto',
              });
            }
          }
        },
      });
    }

    // M03: Indicador de sección activa en Navbar
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('[data-nav-section]'),
    );
    if (navLinks.length > 0) {
      const setActive = (id: string) => {
        navLinks.forEach((link) => {
          link.dataset.active = String(
            link.getAttribute('data-nav-section') === id,
          );
        });
      };

      ['proyectos', 'stack', 'sobre-mi', 'contacto'].forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActive(id),
          onEnterBack: () => setActive(id),
        });
      });

      const heroRoot = document.querySelector<HTMLElement>('[data-hero-root]');
      if (heroRoot) {
        ScrollTrigger.create({
          trigger: heroRoot,
          start: 'top top',
          end: 'bottom 42%',
          onEnterBack: () => setActive(''),
        });
      }
    }

    // M02: Hero coreografiado (entrada + conteo KPI + salida scrub GPU-only)
    const heroRoot = document.querySelector<HTMLElement>('[data-hero-root]');
    if (heroRoot) {
      const heroItems = heroRoot.querySelectorAll<HTMLElement>('[data-hero-stagger]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.07,
            ease: 'power3.out',
            force3D: true,
          },
        );
      }

      heroRoot.querySelectorAll<HTMLElement>('[data-count-to]').forEach((el) => {
        const target = Number(el.getAttribute('data-count-to'));
        const suffix = el.getAttribute('data-count-suffix') ?? '';
        if (!Number.isFinite(target)) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.05,
          delay: 0.25,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${formatEsArNumber(counter.val)}${suffix}`;
          },
        });
      });

      const heroContent = heroRoot.querySelector<HTMLElement>('[data-hero-content]');
      if (heroContent) {
        gsap.to(heroContent, {
          y: -40,
          opacity: 0.16,
          scale: 0.975,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: heroRoot,
            start: 'top top',
            end: 'bottom 18%',
            scrub: 0.45,
          },
        });
      }
    }

    // M01: Aparición y desaparición bidireccional GPU-only en bloques individuales
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.hidden) return;
      const rect = el.getBoundingClientRect();
      const inViewNow =
        rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.08;

      if (!inViewNow) {
        gsap.set(el, {
          opacity: 0,
          y: rect.top >= window.innerHeight * 0.9 ? 26 : -18,
          scale: 0.975,
          force3D: true,
        });
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        end: 'bottom 8%',
        onEnter: () => {
          if (el.hidden) return;
          gsap.to(el, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.56,
            ease: 'power3.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
        onLeave: () => {
          if (el.hidden) return;
          gsap.to(el, {
            opacity: 0,
            y: -20,
            scale: 0.975,
            duration: 0.38,
            ease: 'power2.inOut',
            force3D: true,
            overwrite: 'auto',
          });
        },
        onEnterBack: () => {
          if (el.hidden) return;
          gsap.to(el, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
        onLeaveBack: () => {
          if (el.hidden) return;
          gsap.to(el, {
            opacity: 0,
            y: 26,
            scale: 0.975,
            duration: 0.38,
            ease: 'power2.inOut',
            force3D: true,
            overwrite: 'auto',
          });
        },
      });
    });

    // M01b: Aparición y desaparición bidireccional escalonada GPU-only en grupos Bento
    document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      const getVisibleItems = () =>
        Array.from(group.querySelectorAll<HTMLElement>('[data-reveal-item]')).filter(
          (item) => !item.hidden,
        );

      const initialItems = getVisibleItems();
      if (initialItems.length === 0) return;

      const rect = group.getBoundingClientRect();
      const inViewNow =
        rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.08;

      if (!inViewNow) {
        gsap.set(initialItems, {
          opacity: 0,
          y: rect.top >= window.innerHeight * 0.9 ? 26 : -18,
          scale: 0.97,
          force3D: true,
        });
      }

      ScrollTrigger.create({
        trigger: group,
        start: 'top 90%',
        end: 'bottom 8%',
        onEnter: () => {
          const items = getVisibleItems();
          if (items.length === 0) return;
          gsap.to(items, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.54,
            stagger: 0.07,
            ease: 'power3.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
        onLeave: () => {
          const items = getVisibleItems();
          if (items.length === 0) return;
          gsap.to(items, {
            opacity: 0,
            y: -18,
            scale: 0.97,
            duration: 0.36,
            stagger: 0.035,
            ease: 'power2.inOut',
            force3D: true,
            overwrite: 'auto',
          });
        },
        onEnterBack: () => {
          const items = getVisibleItems();
          if (items.length === 0) return;
          gsap.to(items, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.48,
            stagger: 0.05,
            ease: 'power3.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
        onLeaveBack: () => {
          const items = getVisibleItems();
          if (items.length === 0) return;
          gsap.to(items, {
            opacity: 0,
            y: 24,
            scale: 0.97,
            duration: 0.36,
            stagger: 0.035,
            ease: 'power2.inOut',
            force3D: true,
            overwrite: 'auto',
          });
        },
      });
    });

    // M05: Nodos animados en diagramas de arquitectura SVG
    document.querySelectorAll<HTMLElement>('[data-diagram-root]').forEach((root) => {
      const nodes = root.querySelectorAll<SVGElement>('[data-diagram-node]');
      if (nodes.length === 0) return;

      gsap.set(nodes, { opacity: 0, y: 10 });
      ScrollTrigger.create({
        trigger: root,
        start: 'top 88%',
        end: 'bottom 10%',
        onEnter: () =>
          gsap.to(nodes, {
            opacity: 1,
            y: 0,
            duration: 0.46,
            stagger: 0.05,
            ease: 'power2.out',
            overwrite: 'auto',
          }),
        onLeave: () =>
          gsap.to(nodes, {
            opacity: 0.25,
            y: -6,
            duration: 0.3,
            stagger: 0.025,
            ease: 'power2.inOut',
            overwrite: 'auto',
          }),
        onEnterBack: () =>
          gsap.to(nodes, {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
            ease: 'power2.out',
            overwrite: 'auto',
          }),
        onLeaveBack: () =>
          gsap.to(nodes, {
            opacity: 0,
            y: 10,
            duration: 0.3,
            stagger: 0.025,
            ease: 'power2.inOut',
            overwrite: 'auto',
          }),
      });
    });

    ScrollTrigger.refresh();
  });
}

export function cleanupPortfolioMotion(): void {
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeMatchMedia) {
    activeMatchMedia.revert();
    activeMatchMedia = null;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export function initPortfolioMotion(): void {
  cleanupPortfolioMotion();
  activeAbort = new AbortController();
  const { signal } = activeAbort;

  setupThemeToggle(signal);
  setupCopyEmail(signal);
  setupOpenMail(signal);
  setupSpotlightCards(signal);
  setupProjectFilters(signal);
  setupStackFilters(signal);
  setupGalleryLightbox(signal);
  setupScrollMotion();
}

export function bootPortfolioMotion(): void {
  if (lifecycleBound) return;
  lifecycleBound = true;

  document.addEventListener('astro:before-swap', cleanupPortfolioMotion);
  document.addEventListener('astro:page-load', initPortfolioMotion);
}

bootPortfolioMotion();
