export function animateGuide() {
  const { gsap, ScrollTrigger } = window
  if (!gsap || !ScrollTrigger) return

  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const entrance = {
      y: 20, opacity: 0, duration: 0.7, ease: 'power2.out',
      clearProps: 'opacity,transform'
    }
    // Preserve visible SSR content when hydration follows the first paint.
    const painted = performance.getEntriesByName('first-contentful-paint').length > 0
    gsap.from('.hero .eyebrow, .hero h1, .hero h1 + p, .hero .button, .hero img', {
      ...entrance, opacity: painted ? 1 : 0, y: painted ? 6 : 20, stagger: 0.08
    })

    for (const element of document.querySelectorAll('#why, #highlights-title, article, #tip')) {
      if (painted && element.getBoundingClientRect().top < window.innerHeight) continue
      gsap.from(element, {
        ...entrance,
        scrollTrigger: { trigger: element, start: 'top 95%', once: true }
      })
    }
  })
  return () => media.revert()
}
