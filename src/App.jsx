import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PillNav from './components/PillNav/PillNav'
import logo from './assets/logo.svg'
import DotGrid from './components/DotGrid/DotGrid'
import LogoLoop from './components/LogoLoop/LogoLoop'
import { SiReact, SiAdobe } from 'react-icons/si'
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai"
import './App.css'
import './brand.css'

const items = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' }
]

function Home() { return <div style={{padding:40}}>Accueil</div> }
function About() { return <div style={{padding:40}}>À propos</div> }
function Services() { return <div style={{padding:40}}>Services</div> }
function Contact() { return <div style={{padding:40}}>Contact</div> }

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <DotGrid
          dotSize={5}
          gap={15}
          baseColor="#271E37"
          activeColor="#5227FF"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />

        <header className="site-header">
          <PillNav
            logo={logo}
            logoAlt="Logo Demo"
            items={items}
            activeHref="/"
            className="custom-nav"
            ease="power2.easeOut"
            baseColor="#000000"
            pillColor="#ffffff"
            hoveredPillTextColor="#ffffff"
            pillTextColor="#000000"
            theme="color"
            initialLoadAnimation={true}
          />
        </header>

        <main className="site-main">
          <section className="hero">
            <div className="hero-card">
              <div>Escape </div>
              <div>
                <span> into amazing experiences</span>
              </div>
            </div>
          </section>

          <section className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </section>

          <section className="partners">
            <div className="partners-inner">
              <LogoLoop
                logos={[
                  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
                  { node: <SiAdobe />, title: 'Adobe', href: 'https://adobe.com' },
                  { node: <AiFillGithub />, title: 'Github', href: 'https://github.com' },
                  { node: <AiFillLinkedin/>, title: 'Linkedin', href: 'https://www.linkedin.com' }
                ]}
                speed={100}
                direction="left"
                logoHeight={60}
                gap={60}
                hoverSpeed={0}
                scaleOnHover
                fadeOut
                fadeOutColor="transparent"
                ariaLabel="Technology partners"
              />
            </div>
          </section>
        </main>
      </div>
    </BrowserRouter>
  )
}