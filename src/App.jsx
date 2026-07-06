import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import PillNav from './components/PillNav/PillNav'
import LogoLoop from './components/LogoLoop/LogoLoop'
import TextType from './components/TextType/TextType'
import Stack from './components/Stack/Stack'
import profilePhoto from './assets/profile_photo.webp'
import birbone from './assets/birbone.png'
import birbone1 from './assets/birbone_modal/birbone1.png'
import biyou from './assets/Bi_you.webp'
import biYouAff1 from './assets/bi_you_modal/bi_you_aff_1.webp'
import biYouAff2 from './assets/bi_you_modal/bi_you_aff_2.webp'
import biYouAff3 from './assets/bi_you_modal/bi_you_aff_3.webp'
import biYouAff4 from './assets/bi_you_modal/bi_you_aff_4.webp'
import biYouAff5 from './assets/bi_you_modal/bi_you_aff_5.webp'
import biYouAff6 from './assets/bi_you_modal/bi_you_aff_6.webp'
import biYouAff7 from './assets/bi_you_modal/bi_you_aff_7.webp'
import biYouDownloadPdf from './assets/bi_you_modal/dowload/creation_graphique_Moodboard.Robin.Fligitter.MMI2.2025-2026.SAE401.pdf'
import birboneDownloadPdf from './assets/birbone_modal/dowload/robin.fligitter.SAE301.MMI2.2025-2026 (1).pdf'
import accordu from './assets/accordu.png'
import accorduPhoto1 from './assets/accordu_modal/1.webp'
import accorduPhoto2 from './assets/accordu_modal/2.webp'
import accorduPhoto3 from './assets/accordu_modal/3.webp'
import accorduPhoto4 from './assets/accordu_modal/4.webp'
import accorduPhoto6 from './assets/accordu_modal/Fichier 6@2x.webp'
import accorduPhotoBanana from './assets/accordu_modal/Nano Banana-2025-11-13-15_22_27.webp'
import accorduDownloadPdf from './assets/accordu_modal/dowload/Fligitter.Robin.MMI2.25-26.SAÉ302.Livrables3.pdf'
import others from './assets/others.webp'
import othersCgw from './assets/others_modals/CGW.webp'
import othersDataViz from './assets/others_modals/data_viz.webp'
import othersECoffee from './assets/others_modals/E_coffee.webp'
import othersInfographie from './assets/others_modals/Infographie _ anatomie de l_Odyssey IV.webp'
import othersPoesie from './assets/others_modals/poésie.webp'
import othersPoesie2 from './assets/others_modals/poésie2.webp'
import othersRickMorty from './assets/others_modals/rick&morty.webp'
import cvSvg from './assets/cv_svg.svg?raw'
import logo from './assets/logo.svg'
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiMysql,
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiAdobepremierepro
} from 'react-icons/si'
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai"
import { FiCheck, FiChevronRight, FiDownload, FiExternalLink, FiFileText, FiX } from 'react-icons/fi'
import { FaGraduationCap } from 'react-icons/fa6'
import './App.css'
import './brand.css'

const pdfAssets = import.meta.glob('./assets/**/*.pdf', {
  eager: true,
  import: 'default'
})

const cvDownloadPdf = Object.entries(pdfAssets).find(([assetPath]) => /(^|[\\/])cv(\.[a-z0-9]+)?$/i.test(assetPath))?.[1]

const LazyDomeGallery = lazy(() => import('./components/DomeGallery/DomeGallery'))
const LazyDotGrid = lazy(() => import('./components/DotGrid/DotGrid'))
const LazyCardSwap = lazy(() => import('./components/CardSwap/CardSwap'))
const LazyFlowingMenu = lazy(() => import('./components/FlowingMenu/FlowingMenu'))
const LazyMetaBalls = lazy(() => import('./components/MetaBalls/MetaBalls'))
const LazyMasonry = lazy(() => import('./components/Masonry/Masonry'))

const biyouGalleryImages = [
  { src: biYouAff1, alt: 'Bi YOU - affiche 1' },
  { src: biYouAff2, alt: 'Bi YOU - affiche 2' },
  { src: biYouAff3, alt: 'Bi YOU - affiche 3' },
  { src: biYouAff4, alt: 'Bi YOU - affiche 4' },
  { src: biYouAff5, alt: 'Bi YOU - affiche 5' },
  { src: biYouAff6, alt: 'Bi YOU - affiche 6' },
  { src: biYouAff7, alt: 'Bi YOU - affiche 7' }
]

const accorduMasonryItems = [
  {
    id: '1',
    img: accorduPhoto1,
    url: '#',
    height: 440
  },
  {
    id: '2',
    img: accorduPhoto2,
    url: '#',
    height: 620
  },
  {
    id: '3',
    img: accorduPhoto3,
    url: '#',
    height: 320
  },
  {
    id: '4',
    img: accorduPhoto4,
    url: '#',
    height: 520
  },
  {
    id: '5',
    img: accorduPhoto6,
    url: '#',
    height: 360
  },
  {
    id: '6',
    img: accorduPhotoBanana,
    url: '#',
    height: 560
  }
]

const items = [
  { label: 'Home', href: '#home' },
  { label: 'à propos', href: '#about' },
  { label: 'Mes projets', href: '#project' },
  { label: 'Contact', href: '#contact' }
]

const demoItems = [
  { link: '#', text: 'Bi YOU', projectId: 'biyou', image: biyou, fontFamily: 'Optima, serif', fontWeight: 300 },
  { link: '#', text: 'Birbone', projectId: 'birbone', image: birbone, fontFamily: '"Space Grotesk", sans-serif' },
  { link: '#', text: 'Accordu Sublimu', projectId: 'accordu-sublimu', image: accordu, fontFamily: '"Cormorant Garamond", serif' },
  { link: '#', text: 'Others Projects', projectId: 'others', image: others, fontFamily: '"Guatuzo", sans-serif' }
]

const logoLoopItems = [
  {
    href: 'https://github.com/dev-ribellu',
    ariaLabel: 'GitHub',
    title: 'GitHub',
    node: <AiFillGithub aria-hidden="true" />
  },
  {
    href: cvDownloadPdf ?? biYouDownloadPdf,
    ariaLabel: 'Télécharger le CV',
    title: 'CV',
    node: <span className="logoloop__node logoloop__node--cv" aria-hidden="true" dangerouslySetInnerHTML={{ __html: cvSvg }} />
  },
  {
    href: 'https://www.linkedin.com/in/robin-fligitter/',
    ariaLabel: 'LinkedIn',
    title: 'LinkedIn',
    node: <AiFillLinkedin aria-hidden="true" />
  },
  {
    href: 'https://robinu.ovh/',
    ariaLabel: 'portfolio académique',
    title: 'École',
    node: <FaGraduationCap aria-hidden="true" />
  }
]

const projectModalData = {
  biyou: {
    id: 'biyou',
    variant: 'tabs',
    title: 'Bi YOU',
    description:
      'Bi You est un projet de création de marque de vêtements inspiré par les oeuvres de Fabienne Verdier, une douzaine de vêtements positionné sur une direction artistique de haute couture, avec affiches, posts, et un site de customisation de vêtements ',
    tags: ['#Illustrator', '#Photoshop', '#Design', '#Branding', '#Coding'],
    overview:
      'L’objectif était de créer un affichage détaillé pour les projets du menu, avec une hiérarchie lisible, un rendu premium et une interaction rapide. Le résultat combine une carte centrale, des onglets fluides et une lecture immédiate des informations clés.',
    images: [
      {
        src: biyou,
        alt: 'Capture du projet Bi YOU'
      }
    ],
    skills: [
      'Concevoir une stratégie de communication plurimédia',
      'Analyse stratégique et étude de marché',
      'Créer et décliner une identité visuelle',
      'Design expérience utilisateur appliqué à un site de customisation',
      'Storytelling et scénarisation transmédia',
      'Culture artistique et capacité de recherche/analyse critique'
    ],
    download: {
      label: 'CV',
      description: 'Télécharger mon CV',
      href: cvDownloadPdf ?? biYouDownloadPdf
    },
    primaryAction: {
      label: 'Voir le site',
      href: 'https://dev-ribellu.github.io/SAE_402_personnalisation_produit/home.html',
      icon: FiChevronRight
    }
  },
  birbone: {
    id: 'birbone',
    variant: 'split',
    title: 'Birbone',
    description:
      'Birbone est un back-office e-commerce conçu dans le cadre de la SAE 301 du BUT MMI. L’interface admin, développée avec Retool et Firebase, centralise la gestion des produits, promotions, stocks, ventes, avis, paniers et articles en attente.',
    tags: ['#BackOffice', '#NoCode', '#Firebase', '#Retool', '#UX'],
    summary:
      'Back-office e-commerce en 7 modules avec CRUD différenciés, dashboard KPI et gestion de catalogue, ventes, stocks, avis et promotions.',
    image: birbone1,
    accentTitle: 'Un back-office e-commerce complet pensé pour piloter une activité de vente avec clarté et efficacité.',
    stats: [
      { label: 'Rôle', value: 'Développeur back-office' },
      { label: 'Outils', value: 'Retool / Firebase' },
      { label: 'Modules', value: '7 (CRUD)' }
    ],
    timeline: [
      'Analyse du cahier des charges, des parcours utilisateurs et des besoins métier du back-office.',
      'Conception des maquettes sur Figma avec une logique Dashboard → Liste → Détail et une charte rouge, blanc, noir.',
      'Développement dans Retool et Firebase avec transformers JavaScript pour contourner les limites de jointures et d’actions natives.'
    ],
    skills: [
      'Modéliser une base de données relationnelle (MCD)',
      'Développer un back-office avec un outil no-code',
      'Gérer les contraintes techniques de Firebase sans JOIN natif',
      'Concevoir des parcours utilisateurs et une charte graphique',
      'Mettre en place un suivi de projet inspiré de Scrum'
    ],
    primaryAction: {
      label: 'Voir la fiche projet',
      href: birboneDownloadPdf,
      icon: FiDownload,
      download: true
    },
    secondaryAction: {
      label: 'Voir le site web',
      href: 'https://robinu.retool.com/embedded/public/27d8c15d-6b17-422c-af72-51e02ce5fec4',
      icon: FiExternalLink,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  },
  'accordu-sublimu': {
    id: 'accordu-sublimu',
    variant: 'tabs',
    title: 'Accordu Sublimu',
    description:
      'Accordu Sublimu est un coffret gastronomique premium qui unit un Muscat du Cap Corse AOC et des orangettes au chocolat noir artisanal. Le projet raconte une rencontre entre terroir, élégance et modernité à travers un storytelling territorial assumé.',
    tags: ['#Packaging', '#DirectionArtistique', '#Branding', '#Storytelling'],
    summary:
      'Un coffret pensé comme une expérience de luxe sincère, pour une cible CSP++ et un tourisme premium, avec un accord vin/chocolat porté par une identité visuelle noire et dorée.',
    image: accordu,
    accentTitle: 'Quand le muscat murmure à l’oreille du chocolat',
    stats: [
      { label: 'Rôle', value: 'Direction artistique & branding' },
      { label: 'Cible', value: 'Luxe & gastronomie' },
      { label: 'Livrables', value: 'Packaging + charte' }
    ],
    timeline: [
      'Étude de marché, état de l’art et définition de la cible.',
      'Storytelling territorial et construction du moodboard.',
      'Identité graphique et maquette de packaging finale.'
    ],
    galleryComponent: 'masonry',
    galleryItems: accorduMasonryItems,
    skills: [
      'Construire un storytelling de marque ancré dans un territoire',
      'Définir une cible et un positionnement premium',
      'Composer une identité graphique cohérente (typo, couleurs, moodboard)',
      'Concevoir un packaging avec finitions techniques (embossage, dorure)'
    ],
    download: {
      label: 'Livrables Accordu Sublimu',
      description: 'Télécharger le PDF du projet',
      href: accorduDownloadPdf
    },
    primaryAction: {
      label: 'Voir la maquette',
      href: 'https://rise-status-64297714.figma.site',
      icon: FiChevronRight
    }
  },
  others: {
    id: 'others',
    variant: 'collection',
    title: 'Others Projects',
    description:
      'Cette section regroupe des autres projets et des travaux scolaires/personnels,',
    tags: ['#Concept', '#Expérimentation', '#Portfolio', '#DesignSystem'],
    summary:
      'Un espace pour montrer plusieurs idées en parallèle, avec une structure modulaire et plus compacte.',
    image: others,
    stackImages: [
      othersRickMorty,
      othersInfographie,
      othersPoesie,
      othersPoesie2,
      othersECoffee,
      othersCgw,
      othersDataViz
    ],
    stackLinks: [
      'https://dev-ribellu.github.io/Robin-F-multidating_rick-morty/',
      'https://dev-ribellu.github.io/aurora_project_IFF/archive',
      null,
      null,
      null,
      null,
      'https://www.robinu.ovh/page/lol_data_set_visualisation/'
    ],
    primaryAction: null
  }
}

const skills = [
  { name: 'HTML/CSS', percentage: 90, icon: [SiHtml5, SiCss3] },
  { name: 'JavaScript', percentage: 80, icon: SiJavascript },
  { name: 'Base de données', percentage: 50, icon: SiMysql },
  { name: 'Illustrator', percentage: 75, icon: SiAdobeillustrator },
  { name: 'Photoshop', percentage: 60, icon: SiAdobephotoshop },
  { name: 'Premiere Pro', percentage: 50, icon: SiAdobepremierepro }


]

const projectTabs = [
  { id: 'overview', label: 'Aperçu' },
  { id: 'skills', label: 'Compétences' },
  { id: 'download', label: 'Téléchargement' }
]

function BiYouModalContent({ project, tabPhase, activeTab, displayedTab, requestTabChange, indicatorStyle, tabButtonsRef }) {
  const [galleryFullscreen, setGalleryFullscreen] = useState(false)
  const [galleryMounted, setGalleryMounted] = useState(false)
  const isMasonryGallery = project.galleryComponent === 'masonry'
  const galleryItems = project.galleryItems ?? biyouGalleryImages

  useEffect(() => {
    if (displayedTab !== 'overview') {
      setGalleryMounted(false)
      return undefined
    }

    const mountDelay = isMasonryGallery ? 950 : 1600
    const timeout = window.setTimeout(() => {
      setGalleryMounted(true)
    }, mountDelay)

    return () => window.clearTimeout(timeout)
  }, [displayedTab, project.id, isMasonryGallery])

  useEffect(() => {
    if (displayedTab !== 'overview') {
      setGalleryFullscreen(false)
    }
  }, [displayedTab])

  const panelClassName = `project-modal__content ${tabPhase === 'exiting' ? 'is-exiting' : tabPhase === 'entering' ? 'is-entering' : ''}`.trim()

  const renderTabContent = () => {
    if (displayedTab === 'skills') {
      return (
        <div className={`project-modal__panel project-modal__panel--${tabPhase === 'entering' ? 'enter' : tabPhase === 'exiting' ? 'exit' : 'idle'}`}>
          <ul className="project-modal__skills-list">
            {project.skills.map((skill, index) => (
              <li key={skill} className="project-modal__skill-item" style={{ '--skill-delay': `${index * 0.08}s` }}>
                <FiCheck aria-hidden="true" className="project-modal__skill-icon" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }

    if (displayedTab === 'download') {
      return (
        <div className={`project-modal__panel project-modal__panel--${tabPhase === 'entering' ? 'enter' : tabPhase === 'exiting' ? 'exit' : 'idle'}`}>
          {project.download ? (
            <a className="project-modal__download-card" href={project.download.href} download>
              <span className="project-modal__download-icon-wrap" aria-hidden="true">
                <FiDownload className="project-modal__download-icon" />
              </span>
              <span>
                <strong>{project.download.label}</strong>
                <small>{project.download.description ?? 'Téléchargement disponible'}</small>
              </span>
            </a>
          ) : (
            <div className="project-modal__empty-state">
              <FiFileText aria-hidden="true" className="project-modal__empty-icon" />
              <p>Aucun fichier disponible pour ce projet</p>
            </div>
          )}
        </div>
      )
    }

    const galleryFallback = (
      <div className="project-modal__gallery-loader" role="status" aria-live="polite" aria-label={`Chargement de la galerie ${project.title}`}>
        <div className="project-modal__gallery-loader-card">
          <span className="project-modal__gallery-loader-spinner" aria-hidden="true" />
          <strong>Chargement de la galerie...</strong>
          <span>Préparation de la vue immersive</span>
        </div>
      </div>
    )

    const galleryShell = isMasonryGallery ? (
      <div className="project-modal__gallery-shell project-modal__gallery-shell--masonry">
        <div className="project-modal__masonry-shell">
          {galleryMounted ? (
            <Suspense fallback={galleryFallback}>
              <LazyMasonry
                items={galleryItems}
                ease="power3.out"
                duration={0.6}
                stagger={0.05}
                animateFrom="bottom"
                scaleOnHover
                hoverScale={0.95}
                blurToFocus
                colorShiftOnHover={false}
                preloadDelayMs={650}
              />
            </Suspense>
          ) : galleryFallback}
        </div>
      </div>
    ) : (
      <div className={`project-modal__gallery-shell ${galleryFullscreen ? 'is-fullscreen' : ''}`}>
        {galleryMounted ? (
          <Suspense fallback={galleryFallback}>
            <LazyDomeGallery
              images={biyouGalleryImages}
              fit={0.65}
              minRadius={450}
              maxVerticalRotationDeg={20}
              segments={28}
              dragDampening={0.2}
              grayscale={false}
              className="project-modal__dome"
              fullScreenMode={galleryFullscreen}
              onRequestFullscreen={() => setGalleryFullscreen(true)}
              onRequestExitFullscreen={() => setGalleryFullscreen(false)}
              preloadDelayMs={900}
            />
          </Suspense>
        ) : galleryFallback}
      </div>
    )

    const galleryViewport = !isMasonryGallery && galleryFullscreen
      ? createPortal(
          <div className="project-modal__gallery-portal" role="dialog" aria-modal="true" aria-label={`Galerie ${project.title} en plein écran`}>
            <div className="project-modal__gallery-portal-inner">
              {galleryShell}
            </div>
          </div>,
          document.body
        )
      : null

    return (
      <>
        {galleryFullscreen ? null : (
          <div className={`project-modal__panel project-modal__panel--${tabPhase === 'entering' ? 'enter' : tabPhase === 'exiting' ? 'exit' : 'idle'}`}>
            {isMasonryGallery ? (
              <div className="project-modal__gallery-hero project-modal__gallery-hero--masonry">
                <div className="project-modal__gallery-story">
                  <div>
                    <h4>{project.accentTitle}</h4>
                    <p>{project.summary}</p>
                  </div>
                  <div className="project-modal__stat-grid project-modal__stat-grid--masonry">
                    {(project.stats ?? []).map(stat => (
                      <article className="project-modal__stat-card" key={stat.label}>
                        <span>{stat.label}</span>
                        <strong>{stat.value}</strong>
                      </article>
                    ))}
                  </div>
                  <div className="project-modal__timeline-card project-modal__timeline-card--masonry">
                    <h4>Process</h4>
                    <ol className="project-modal__timeline-list">
                      {(project.timeline ?? []).map((step, index) => (
                        <li key={step}>
                          <span>{index + 1}</span>
                          <p>{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {galleryShell}
              </div>
            ) : (
              <div className="project-modal__gallery-hero">
                <div className="project-modal__gallery-header">
                  <div>
                    <h4>Galerie immersive</h4>
                    <p>Glissez dans la sphère et explore les références visuelles du projet.</p>
                  </div>
                  <button
                    type="button"
                    className="project-modal__gallery-action"
                    onClick={() => setGalleryFullscreen(true)}
                  >
                    Passer en plein écran
                  </button>
                </div>

                {galleryShell}
              </div>
            )}
          </div>
        )}

        {galleryViewport}
      </>
    )
  }

  return (
    <>
      <div className="project-modal__tabs" role="tablist" aria-label="Navigation des contenus du projet">
        {projectTabs.map(tab => (
          <button
            key={tab.id}
            ref={node => {
              if (node) {
                tabButtonsRef.current[tab.id] = node
              }
            }}
            type="button"
            className={`project-modal__tab ${activeTab === tab.id ? 'is-active' : ''}`}
            onClick={() => requestTabChange(tab.id)}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`project-modal-panel-${tab.id}`}
            id={`project-modal-tab-${tab.id}`}
          >
            {tab.label}
          </button>
        ))}
        <span className="project-modal__tab-indicator" style={indicatorStyle} aria-hidden="true" />
      </div>

      <div className="project-modal__content-wrap">
        <div className={panelClassName} role="tabpanel" id={`project-modal-panel-${displayedTab}`} aria-labelledby={`project-modal-tab-${displayedTab}`}>
          {renderTabContent()}
        </div>
      </div>
    </>
  )
}

function BirboneModalContent({ project }) {
  return (
    <div className="project-modal__variant project-modal__variant--birbone">
      <div className="project-modal__split-layout project-modal__split-layout--birbone">
        <div className="project-modal__visual-frame project-modal__visual-frame--birbone">
          <img src={project.image} alt={project.title} className="project-modal__visual-image project-modal__visual-image--birbone" loading="lazy" decoding="async" />
          <div className="project-modal__ribbon">Back-office</div>
        </div>

        <div className="project-modal__info-stack">
          <div className="project-modal__quote-card">
            <p className="project-modal__quote-mark">“</p>
            <TextType
              as="p"
              className="project-modal__quote-text"
              text={[project.accentTitle, 'Une structure plus nette', 'Une lecture plus directe']}
              typingSpeed={55}
              pauseDuration={1300}
              deletingSpeed={30}
              showCursor={false}
              variableSpeed={{ min: 30, max: 90 }}
            />
          </div>

          <div className="project-modal__stat-grid project-modal__stat-grid--stack">
            {project.stats.map(stat => (
              <article className="project-modal__stat-card" key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </article>
            ))}
          </div>

          <div className="project-modal__timeline-card">
            <h4>Process</h4>
            <ol className="project-modal__timeline-list">
              {project.timeline.map((step, index) => (
                <li key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="project-modal__feature-cloud">
            {project.skills.map(skill => (
              <span key={skill} className="project-modal__feature-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AccorduModalContent({ project }) {
  return (
    <div className="project-modal__variant project-modal__variant--editorial">
      <div className="project-modal__editorial-layout">
        <div className="project-modal__editorial-hero">
          <img src={project.image} alt={project.title} className="project-modal__editorial-image" loading="lazy" decoding="async" />
        </div>

        <div className="project-modal__editorial-body">
          <blockquote className="project-modal__editorial-quote">
            {project.quote}
          </blockquote>

          <div className="project-modal__section-grid">
            {project.sections.map(section => (
              <section className="project-modal__section-card" key={section.title}>
                <h4>{section.title}</h4>
                <p>{section.text}</p>
              </section>
            ))}
          </div>

          <div className="project-modal__bullets-panel">
            <h4>Compétences</h4>
            <ul className="project-modal__bullet-list">
              {project.skills.map((skill, index) => (
                <li key={skill} style={{ '--bullet-delay': `${index * 0.08}s` }}>
                  <FiCheck aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function OthersModalContent({ project }) {
  const images = project.stackImages ?? []
  const links = project.stackLinks ?? []

  const renderDragHandle = () => (
    <span className="project-modal__drag-handle" aria-hidden="true">
      <span className="project-modal__drag-handle-dot" />
      <span className="project-modal__drag-handle-dot" />
      <span className="project-modal__drag-handle-dot" />
      <span className="project-modal__drag-handle-dot" />
      <span className="project-modal__drag-handle-dot" />
      <span className="project-modal__drag-handle-dot" />
    </span>
  )

  return (
    <div className="project-modal__variant project-modal__variant--stack">
      <div className="project-modal__stack-wrap">
        <Stack
          randomRotation={false}
          sensitivity={200}
          sendToBackOnClick={true}
          cards={images.map((src, i) => {
            const link = links[i] ?? src
            const opensImagePreview = !links[i]
            const cardImage = (
              <img
                src={src}
                alt={`card-${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                draggable="false"
                onDragStart={event => event.preventDefault()}
              />
            )

            const cardContent = (
              <div className="project-modal__stack-card">
                {renderDragHandle()}
                {cardImage}
              </div>
            )

            return link ? (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal__stack-card-link"
                draggable="false"
                onDragStart={event => event.preventDefault()}
                title={opensImagePreview ? 'Ouvrir l\'image en grand' : 'Ouvrir le projet'}
              >
                {cardContent}
              </a>
            ) : (
              <div key={i} className="project-modal__stack-card-wrap">
                {cardContent}
              </div>
            )
          })}
          autoplay={false}
          autoplayDelay={3000}
          pauseOnHover={false}
        />
      </div>
    </div>
  )
}

function ProjectModal({ project, phase, onRequestClose }) {
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const tabButtonsRef = useRef({})
  const pendingTabRef = useRef('overview')
  const [activeTab, setActiveTab] = useState('overview')
  const [displayedTab, setDisplayedTab] = useState('overview')
  const [tabPhase, setTabPhase] = useState('idle')
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })

  const isOpen = Boolean(project)

  useEffect(() => {
    if (!isOpen) return undefined

    const previouslyFocused = document.activeElement
    const timeout = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 0)

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onRequestClose()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const focusable = modalRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )

      if (!focusable || focusable.length === 0) {
        return
      }

      const focusables = Array.from(focusable)
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [isOpen, onRequestClose])

  useLayoutEffect(() => {
    if (!isOpen) return

    const updateIndicator = () => {
      const button = tabButtonsRef.current[activeTab]
      if (!button) return

      setIndicatorStyle({
        left: button.offsetLeft,
        width: button.offsetWidth
      })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeTab, isOpen])

  useEffect(() => {
    if (tabPhase !== 'exiting') {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setDisplayedTab(pendingTabRef.current)
      setTabPhase('entering')
    }, 170)

    return () => window.clearTimeout(timer)
  }, [tabPhase])

  useEffect(() => {
    if (tabPhase !== 'entering') {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setTabPhase('idle')
    }, 220)

    return () => window.clearTimeout(timer)
  }, [tabPhase, displayedTab])

  useEffect(() => {
    setDisplayedTab('overview')
    setActiveTab('overview')
    setTabPhase('idle')
  }, [project?.id])

  const requestTabChange = nextTab => {
    if (nextTab === activeTab || tabPhase !== 'idle') {
      return
    }

    pendingTabRef.current = nextTab
    setActiveTab(nextTab)
    setTabPhase('exiting')
  }

  if (!isOpen) {
    return null
  }

  const modalActions = [project.primaryAction, project.secondaryAction].filter(Boolean)

  return (
    <div
      className={`project-modal ${phase === 'opening' ? 'project-modal--opening' : ''} ${phase === 'closing' ? 'project-modal--closing' : ''}`.trim()}
      onMouseDown={event => {
        if (event.target === event.currentTarget) {
          onRequestClose()
        }
      }}
    >
      <div className="project-modal__dialog" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button
          type="button"
          className="project-modal__close"
          ref={closeButtonRef}
          onClick={onRequestClose}
          aria-label="Fermer la modale"
        >
          <FiX aria-hidden="true" />
        </button>

        <header className="project-modal__header">
          <div>
            <p className="project-modal__eyebrow">Project details</p>
            <h3 id="project-modal-title">{project.title}</h3>
          </div>
        </header>

        <div className="project-modal__body">
          <p className="project-modal__description">{project.description}</p>

          <div className="project-modal__tags" aria-label="Tags du projet">
            {project.tags.map((tag, index) => (
              <span
                key={tag}
                className="project-modal__tag"
                style={{ '--tag-delay': `${index * 0.05}s` }}
              >
                {tag}
              </span>
            ))}
          </div>

          {project.variant === 'tabs' ? (
            <BiYouModalContent
              project={project}
              tabPhase={tabPhase}
              activeTab={activeTab}
              displayedTab={displayedTab}
              requestTabChange={requestTabChange}
              indicatorStyle={indicatorStyle}
              tabButtonsRef={tabButtonsRef}
            />
          ) : project.variant === 'split' ? (
            <BirboneModalContent project={project} />
          ) : project.variant === 'editorial' ? (
            <AccorduModalContent project={project} />
          ) : (
            <OthersModalContent project={project} />
          )}
        </div>

        <footer className="project-modal__footer">
          <div className="project-modal__actions">
            {modalActions.map((action, index) => {
              const ActionIcon = action.icon ?? FiChevronRight
              const actionClassName = index === 0 ? 'project-modal__action project-modal__action--primary' : 'project-modal__action project-modal__action--secondary'

              return (
                <a
                  key={action.label}
                  className={actionClassName}
                  href={action.href}
                  target={action.download ? undefined : action.target ?? '_blank'}
                  rel={action.download ? undefined : action.rel ?? 'noreferrer'}
                  download={action.download ? '' : undefined}
                >
                  <ActionIcon aria-hidden="true" />
                  <span>{action.label.toUpperCase()}</span>
                </a>
              )
            })}
          </div>
        </footer>
      </div>
    </div>
  )
}

function SkillsCardContent({ visible }) {
  return (
    <>
      <p className="skills-card__eyebrow">Compétences</p>
      <h3 className="skills-card__title">Mes outils</h3>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className="skill-row"
            style={{
              '--percentage': `${skill.percentage}%`,
              '--delay': `${index * 0.1}s`
            }}
          >
            <div className="skill-row__header">
              {(() => {
                const SkillIcon = skill.icon
                return (
              <span className="skill-row__label">
                <span className="skill-row__icons" aria-hidden="true">
                  {Array.isArray(skill.icon)
                    ? skill.icon.map((Icon, iconIndex) => <Icon key={`${skill.name}-${iconIndex}`} className="skill-row__icon" />)
                    : <SkillIcon className="skill-row__icon" />}
                </span>
                <span>{skill.name}</span>
              </span>
                )
              })()}
              <span className="skill-row__value">{skill.percentage}%</span>
            </div>

            <div
              className="skill-bar"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={skill.percentage}
              aria-label={`${skill.name} ${skill.percentage}%`}
            >
              <div className="skill-bar__track">
                <div
                  className="skill-bar__fill"
                  style={{ width: visible ? `${skill.percentage}%` : '0%' }}
                />
                <div className="skill-bar__badge">{skill.percentage}%</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ContactForm({ showMetaBalls }) {
  const formRef = useRef(null)
  const [formState, setFormState] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async event => {
    event.preventDefault()

    if (formState === 'loading') {
      return
    }

    const form = formRef.current
    if (!form) {
      return
    }

    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    setFormState('loading')
    setStatusMessage('Envoi en cours...')

    try {
      const response = await fetch('https://formspree.io/f/mzdlovbq', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      const result = await response.json().catch(() => null)

      if (!response.ok) {
        const errorMessage = result?.errors?.[0]?.message ?? 'Une erreur est survenue lors de l’envoi.'
        throw new Error(errorMessage)
      }

      form.reset()
      setFormState('success')
      setStatusMessage('Message envoyé avec succès. Je vous répondrai par email.')
    } catch (error) {
      setFormState('error')
      setStatusMessage(error instanceof Error ? error.message : 'Impossible d’envoyer le message pour le moment.')
    }
  }

  return (
    <div className="contact-section">
      <div className="contact-section__intro">
        <p className="contact-section__eyebrow">Contact</p>
        <TextType
          as="h2"
          className="contact-section__title"
          text={['Écrivons ensemble votre projet', 'Une idée, un site, un message ?']}
          typingSpeed={60}
          pauseDuration={1500}
          deletingSpeed={40}
          showCursor
          cursorCharacter="|"
          variableSpeed={{ min: 30, max: 120 }}
          cursorBlinkDuration={0.45}
        />
        <p className="contact-section__subtitle">
          Remplissez le formulaire, je vous réponds rapidement.
        </p>
      </div>

      <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
        <div className="contact-form__backdrop" aria-hidden="true">
          {showMetaBalls ? (
            <Suspense fallback={null}>
              <LazyMetaBalls
                color="#ffffff"
                cursorBallColor="#ffffff"
                cursorBallSize={2}
                ballCount={15}
                animationSize={30}
                enableMouseInteraction
                enableTransparency={true}
                hoverSmoothness={0.15}
                clumpFactor={1}
                speed={0.3}
              />
            </Suspense>
          ) : null}
        </div>

        <div className="contact-form__content">
          <div className="contact-form__grid">
            <label className="contact-field">
              <span>Nom</span>
              <input type="text" name="nom" placeholder="Votre nom" required />
            </label>

            <label className="contact-field">
              <span>Prénom</span>
              <input type="text" name="prenom" placeholder="Votre prénom" required />
            </label>

            <label className="contact-field">
              <span>Entreprise</span>
              <input type="text" name="entreprise" placeholder="Le nom de votre entreprise" />
            </label>

            <label className="contact-field">
              <span>Adresse email</span>
              <input type="email" name="email" placeholder="votre@email.com" required />
            </label>
          </div>

          <label className="contact-field contact-field--full">
            <span>Texte</span>
            <textarea name="message" rows="7" placeholder="Décris votre projet, votre besoin ou votre idée..." required />
          </label>

          <div
            className={`contact-form__status contact-form__status--${formState}`}
            role="status"
            aria-live="polite"
          >
            {statusMessage || 'Le formulaire est prêt à envoyer.'}
          </div>

          <div className="contact-form__actions">
            <button type="submit" className="contact-form__button" disabled={formState === 'loading'}>
              {formState === 'loading' ? 'Envoi...' : formState === 'success' ? 'Message envoyé' : 'Envoyer le message'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState('#home')
  const [skillsCardVisible, setSkillsCardVisible] = useState(false)
  const [projectModal, setProjectModal] = useState(null)
  const [projectModalPhase, setProjectModalPhase] = useState('closed')
  const [showDotGrid, setShowDotGrid] = useState(false)
  const [showCardSwap, setShowCardSwap] = useState(false)
  const [showFlowingMenu, setShowFlowingMenu] = useState(false)
  const [showMetaBalls, setShowMetaBalls] = useState(false)
  const aboutSectionRef = useRef(null)
  const projectSectionRef = useRef(null)
  const contactSectionRef = useRef(null)
  const projectModalHistoryStateRef = useRef(null)

  useEffect(() => {
    let timeoutId = null
    let idleId = null

    const activate = () => setShowDotGrid(true)

    if (window.requestIdleCallback) {
      idleId = window.requestIdleCallback(activate, { timeout: 600 })
    } else {
      timeoutId = window.setTimeout(activate, 350)
    }

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId)
      }

      if (idleId !== null && window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [])

  useEffect(() => {
    const targets = [
      [aboutSectionRef.current, setShowCardSwap],
      [projectSectionRef.current, setShowFlowingMenu],
      [contactSectionRef.current, setShowMetaBalls]
    ].filter(([node]) => Boolean(node))

    if (!targets.length) return undefined

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return

          if (entry.target === aboutSectionRef.current) setShowCardSwap(true)
          if (entry.target === projectSectionRef.current) setShowFlowingMenu(true)
          if (entry.target === contactSectionRef.current) setShowMetaBalls(true)
        })
      },
      { threshold: 0.2, rootMargin: '160px 0px' }
    )

    targets.forEach(([node]) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const openProjectModal = project => {
    setProjectModal(project)
    setProjectModalPhase('opening')
  }

  const requestCloseProjectModal = () => {
    if (!projectModal) {
      return
    }

    if (projectModalHistoryStateRef.current) {
      window.history.back()
      return
    }

    setProjectModalPhase('closing')
  }

  useEffect(() => {
    if (!projectModal) {
      projectModalHistoryStateRef.current = null
      return undefined
    }

    const historyState = {
      ...(window.history.state ?? {}),
      __projectModal: projectModal.id
    }

    projectModalHistoryStateRef.current = projectModal.id
    window.history.pushState(historyState, '', window.location.href)

    const handlePopState = event => {
      if (projectModalHistoryStateRef.current && event.state?.__projectModal !== projectModalHistoryStateRef.current) {
        setProjectModalPhase('closing')
      }
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
      projectModalHistoryStateRef.current = null
    }
  }, [projectModal?.id])

  useEffect(() => {
    const ids = ['home', 'about', 'project', 'contact']
    const header = document.querySelector('.site-header')
    const headerOffset = header?.offsetHeight || 0

    const sections = ids.map(id => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`)
          }
        })
      },
      { root: null, rootMargin: `-${headerOffset}px 0px 0px 0px`, threshold: 0.5 }
    )

    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const node = aboutSectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsCardVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (projectModalPhase !== 'closing') {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setProjectModal(null)
      setProjectModalPhase('closed')
    }, 300)

    return () => window.clearTimeout(timer)
  }, [projectModalPhase])

  return (
    <BrowserRouter>
      <div className="app-root">
        {showDotGrid ? (
          <Suspense fallback={null}>
            <LazyDotGrid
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
          </Suspense>
        ) : null}

        <header className="site-header">
          <PillNav
            logo={logo}
            logoAlt="Logo Demo"
            items={items}
            activeHref={activeId}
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
          <section id="home" className="hero">
            <div className="hero-card">
              <span className="hero-card__line hero-card__line--primary">Escape</span>
              <span className="hero-card__line hero-card__line--secondary">into amazing experiences</span>
            </div>
          </section>

          <section className="logo-loop-section" aria-label="Liens rapides">
            <LogoLoop
              logos={logoLoopItems}
              speed={40}
              gap={120}
              logoHeight={100}
              pauseOnHover={true}
              scaleOnHover={true}
              fadeOut={true}
              fadeOutColor="rgba(8, 5, 16, 0.96)"
              className="logo-loop-section__loop"
            />
          </section>

          
          <section id="about" ref={aboutSectionRef} className="content" style={{ paddingBottom: '300px' }}>
            <div style={{ height: '720px', position: 'relative' }}>
              {showCardSwap ? (
                <Suspense fallback={<div className="heavy-placeholder heavy-placeholder--about" aria-hidden="true" />}>
                  <LazyCardSwap width={900} height={640} cardDistance={80} verticalDistance={90} delay={5000} pauseOnHover={true}>
                    <div className="card about-card">
                  <div className="profile-card">
                    <img src={profilePhoto} alt="Robin Fligitter" className="profile-photo" loading="lazy" decoding="async" />
                    <div className="profile-meta">
                      <h3>Robin Fligitter</h3>
                      <p>BUT MMI</p>
                    </div>
                  </div>
                    </div>
                    <div className={`card skills-card about-card ${skillsCardVisible ? 'skills-card--visible' : ''}`}>
                      <SkillsCardContent visible={skillsCardVisible} />
                    </div>
                    <div className="card about-card">
                  <div className="location-card">
                    <div className="location-card__info">
                      <p className="location-card__eyebrow">Profil</p>
                      <h3 className="location-card__title">Robin Fligitter</h3>

                      <div className="location-card__details">
                        <div className="location-card__detail">
                          <span className="location-card__label">Name :</span>
                          <span className="location-card__value">Robin Fligitter</span>
                        </div>
                        <div className="location-card__detail">
                          <span className="location-card__label">Years :</span>
                          <span className="location-card__value">22 ans</span>
                        </div>
                        <div className="location-card__detail">
                          <span className="location-card__label">Location :</span>
                          <span className="location-card__value">Bastia, Corte</span>
                        </div>
                        <div className="location-card__detail location-card__detail--searching">
                          <span className="location-card__label">Activity:</span>
                          <TextType
                            as="span"
                            className="location-card__search"
                            text={['Graphiste', 'Communicant', 'Front-end Developer']}
                            typingSpeed={70}
                            pauseDuration={1200}
                            deletingSpeed={35}
                            showCursor
                            cursorCharacter="|"
                            variableSpeed={{ min: 35, max: 95 }}
                            cursorBlinkDuration={0.45}
                          />
                        </div>
                        <div className="location-card__detail">
                          <span className="location-card__label">Formation :</span>
                          <span className="location-card__value">BUT MMI 3 ème année</span>
                        </div>
                      </div>
                    </div>

                    <div className="location-card__map">
                      <div className="location-card__map-frame">
                        <iframe
                          title="Carte de Bastia"
                          src="https://www.google.com/maps?q=Bastia%2C%20Corse&z=13&output=embed"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          allowFullScreen
                        />
                      </div>
                      <p className="location-card__map-caption">Bastia, Corse</p>
                    </div>
                  </div>
                    </div>
                  </LazyCardSwap>
                </Suspense>
              ) : (
                <div className="heavy-placeholder heavy-placeholder--about" aria-hidden="true" />
              )}
            </div>
          </section>

          <section id="project" ref={projectSectionRef} className="content">
            <div style={{ height: '600px', position: 'relative' }}>
              {showFlowingMenu ? (
                <Suspense fallback={<div className="heavy-placeholder heavy-placeholder--project" aria-hidden="true" />}>
                  <LazyFlowingMenu
                    items={demoItems}
                    onItemClick={item => {
                      if (item.projectId && projectModalData[item.projectId]) {
                        openProjectModal(projectModalData[item.projectId])
                      }
                    }}
                    speed={16}
                    textColor="#ffffff"
                    bgColor="#120F17"
                    marqueeBgColor="#ffffff"
                    marqueeTextColor="#120F17"
                    borderColor="#ffffff"
                  />
                </Suspense>
              ) : (
                <div className="heavy-placeholder heavy-placeholder--project" aria-hidden="true" />
              )}
            </div>
          </section>

          <section id="contact" ref={contactSectionRef} className="content contact-content">
            <ContactForm showMetaBalls={showMetaBalls} />
          </section>

          
        </main>

        <ProjectModal project={projectModal} phase={projectModalPhase} onRequestClose={requestCloseProjectModal} />
      </div>
    </BrowserRouter>
  )
}