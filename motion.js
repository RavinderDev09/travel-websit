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
    gsap.from('.hero h1, .hero h1 + p, .hero .button, .hero img', {
      ...entrance, stagger: 0.08
    })

    for (const element of document.querySelectorAll('#why, #highlights-title, article, #tip')) {
      gsap.from(element, {
        ...entrance,
        scrollTrigger: { trigger: element, start: 'top 95%', once: true }
      })
    }
  })
  return () => media.revert()
}
