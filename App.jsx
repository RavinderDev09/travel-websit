import { useLayoutEffect } from 'react'
import { animateGuide } from './motion.js'

const sights = [
  {
    "objectPosition": "center 72%",
    "src": "images/city-palace.jpg",
    "width": "960",
    "height": "1280",
    "alt": "An illuminated domed pavilion across a stone courtyard at City Palace at night.",
    "title": "City Palace",
    "description": "Walk through a succession of courtyards, painted rooms and narrow passages. Pause at the windows overlooking Lake Pichola to see how the old city meets the water.",
    "time": "Day one, morning"
  },
  {
    "objectPosition": "center 40%",
    "src": "images/lake-pichola.jpg",
    "width": "1200",
    "height": "1600",
    "alt": "A pigeon perches on the edge of a boat beneath a lifebuoy, with Lake Pichola and the hills beyond.",
    "title": "A boat ride on Lake Pichola",
    "description": "From the water, the palace walls look even taller. Look out for the island palaces and the steps leading down to the lake as you pass the shoreline.",
    "time": "Day one, late afternoon"
  },
  {
    "objectPosition": "center 50%",
    "src": "images/sajjangarh.jpg",
    "width": "960",
    "height": "640",
    "alt": "A curving hill road leads to the Monsoon Palace against a peach-coloured sunset sky.",
    "title": "Sunset at Sajjangarh",
    "description": "Also known as the Monsoon Palace, Sajjangarh sits high above Udaipur. Arrive while there’s still daylight to see the lakes and surrounding hills before the evening light fades.",
    "time": "Day two, before sunset"
  }
]

function Highlight({ sight, number }) {
  return (
    <article className="grid">
      <img className="span-6" src={sight.src} width={sight.width} height={sight.height}
           alt={sight.alt} loading="lazy" style={{ objectPosition: sight.objectPosition }} />
      <div className="span-5">
        <span aria-hidden="true">{String(number).padStart(2, '0')}</span>
        <h3>{sight.title}</h3>
        <p>{sight.description}</p>
        <p className="timing"><strong>Good for</strong> · {sight.time}</p>
      </div>
    </article>
  )
}

function Header() {
  return (
    <header className="container">
      <span className="wordmark">Weekend Notes</span>
      <nav aria-label="Weekend guide">
        <a href="#why">Why Udaipur</a>
        <a href="#highlights">Highlights</a>
        <a href="#tip"><span>Weekend </span>tip</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero grid" aria-labelledby="title">
        <div className="span-5">
          <p className="eyebrow">Rajasthan, India</p>
          <h1 id="title">Two days<br /> in Udaipur</h1>
          <p>Spend a weekend exploring palace courtyards, crossing Lake Pichola and watching the sun set over the Aravalli hills.</p>
          <a className="button" href="#highlights">See the highlights <span aria-hidden="true">↓</span></a>
        </div>
        <img className="span-7" src="images/udaipur.jpg" width="1440" height="1920" fetchPriority="high"
             alt="Rows of arched balconies on Udaipur’s City Palace rise above the water of Lake Pichola." />
      </section>
  )
}

function Intro() {
  return (
    <section className="grid" id="why" aria-labelledby="why-title">
        <h2 className="span-5" id="why-title">Why a weekend here</h2>
        <p className="span-7">Udaipur is easy to enjoy at a slower pace. The old city and Lake Pichola sit close together, so you can spend a morning exploring the palace and an afternoon on the water. Save the following evening for the hills above the city.</p>
      </section>
  )
}

function Highlights() {
  return (
    <section id="highlights" aria-labelledby="highlights-title">
        <h2 id="highlights-title">Three highlights</h2>
        <div className="itinerary">
          <strong>At a glance</strong>
          <span>Day 1 &middot; City Palace and Lake Pichola</span>
          <span>Day 2 &middot; Sunset at Sajjangarh</span>
        </div>
        {sights.map((sight, index) => (
          <Highlight key={sight.src} sight={sight} number={index + 1} />
        ))}
      </section>
  )
}

function Tip() {
  return (
    <section className="grid" id="tip" aria-labelledby="tip-title">
        <h2 className="span-5" id="tip-title">A little planning goes a long way</h2>
        <div className="span-7">
          <p>Keep City Palace and Lake Pichola together on your first day. They share the same waterfront, so you can explore both without crossing town. Leave the second evening free for the drive up to Sajjangarh.</p>
          <p>Check boat departures, palace closing times and the local sunset time before you set out.</p>
        </div>
      </section>
  )
}

function Footer() {
  return (
    <footer className="container">
      <div>
        <span className="wordmark">Weekend Notes</span>
        <p>Udaipur, Rajasthan, India</p>
      </div>
      <nav aria-label="More information">
      <a href="https://www.tourism.rajasthan.gov.in/monsoon-palace.html" target="_blank" rel="noopener noreferrer">Official Rajasthan Tourism</a>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </nav>
      <h2>Photo credits</h2>
      <ul>
        <li><a href="https://commons.wikimedia.org/wiki/File:City_Palace_Udaipur_View_from_Lake.jpg" target="_blank" rel="noopener noreferrer">City Palace from the lake</a> by Praroop Bhatt</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:City_Palace_Courtyards.jpg" target="_blank" rel="noopener noreferrer">City Palace courtyard</a> by Bhumisarkar3402</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Boat_ride_on_Lake_Pichola,_Udaipur.jpg" target="_blank" rel="noopener noreferrer">Lake Pichola boat ride</a> by Puru.singh96</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Sajjangarh_Monsoon_Palace_at_dusk,_Udaipur,_Rajasthan,_India.jpg" target="_blank" rel="noopener noreferrer">Sajjangarh at dusk</a> by UnpetitproleX</li>
      </ul>
      <p>All photographs via Wikimedia Commons, optimised for the web and shared under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</p>
    </footer>
  )
}

export default function App() {
  useLayoutEffect(animateGuide, [])
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="container">
        <Hero />
        <Intro />
        <Highlights />
        <Tip />
      </main>
      <Footer />
    </>
  )
}
