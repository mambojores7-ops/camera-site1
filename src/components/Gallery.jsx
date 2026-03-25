import { useState, useEffect, useRef } from 'react'
import styles from './Gallery.module.css'

import p01 from '../assets/images/p01.jpeg'
import p02 from '../assets/images/p02.jpeg'
import p03 from '../assets/images/p03.jpeg'
import p04 from '../assets/images/p04.jpeg'
import p05 from '../assets/images/p05.jpeg'
import p06 from '../assets/images/p06.jpeg'
import p07 from '../assets/images/p07.jpeg'
import p08 from '../assets/images/p08.jpeg'
import p09 from '../assets/images/p09.jpeg'
import p10 from '../assets/images/p10.jpeg'
import p11 from '../assets/images/p11.jpeg'
import p12 from '../assets/images/p12.jpeg'
import p13 from '../assets/images/p13.jpeg'
import p14 from '../assets/images/p14.jpeg'
import p15 from '../assets/images/p15.jpeg'
import p16 from '../assets/images/p16.jpeg'
import p17 from '../assets/images/p17.jpeg'
import p18 from '../assets/images/p18.jpeg'
import p19 from '../assets/images/p19.jpeg'
import p20 from '../assets/images/p20.jpeg'
import p21 from '../assets/images/p21.jpeg'
import p22 from '../assets/images/p22.jpeg'

const PHOTOS = [
  { id: 1,  src: p04, alt: 'Caméra extérieure sur façade',        category: 'cameras'       },
  { id: 2,  src: p01, alt: 'Caméra intérieure plafond',           category: 'cameras'       },
  { id: 3,  src: p03, alt: 'Moniteur Hikvision multi-caméras',    category: 'installations'  },
  { id: 4,  src: p16, alt: 'Surveillance boutique temps réel',    category: 'installations'  },
  { id: 5,  src: p12, alt: 'Caméras dôme extérieures',            category: 'cameras'       },
  { id: 6,  src: p19, alt: 'Installation Hikvision façade',       category: 'cameras'       },
  { id: 7,  src: p09, alt: 'Technicien installation caméra',      category: 'installations'  },
  { id: 8,  src: p17, alt: 'Technicien tableau électrique',       category: 'installations'  },
  { id: 9,  src: p02, alt: 'DVR board + WD Purple 1TB',           category: 'reseaux'       },
  { id: 10, src: p08, alt: 'Salle de contrôle multi-écrans',      category: 'installations'  },
  { id: 11, src: p11, alt: 'Dell laptops disponibles',            category: 'materiel'      },
  { id: 12, src: p13, alt: 'HP laptop Windows 11',                category: 'materiel'      },
  { id: 13, src: p06, alt: 'Gamme caméras IP Weisky',             category: 'cameras'       },
  { id: 14, src: p14, alt: 'Catalogue caméras HiEasy solaires',   category: 'cameras'       },
  { id: 15, src: p18, alt: 'Caméra solaire 4G PTZ',               category: 'cameras'       },
  { id: 16, src: p20, alt: 'Kit caméras multi-têtes',             category: 'cameras'       },
  { id: 17, src: p05, alt: 'Redmi phones en stock',               category: 'materiel'      },
  { id: 18, src: p10, alt: 'Samsung Galaxy S22 Ultra',            category: 'materiel'      },
  { id: 19, src: p15, alt: 'Starlink — connexion satellite',      category: 'reseaux'       },
  { id: 20, src: p21, alt: 'Starlink unboxing',                   category: 'reseaux'       },
  { id: 21, src: p22, alt: 'Stock Starlink disponible',           category: 'reseaux'       },
  { id: 22, src: p07, alt: 'Services vidéosurveillance HTS',      category: 'cameras'       },
]

const FILTERS = [
  { label: 'Tous',          value: 'all'           },
  { label: 'Caméras',       value: 'cameras'       },
  { label: 'Installations', value: 'installations'  },
  { label: 'Réseaux',       value: 'reseaux'       },
  { label: 'Matériel IT',   value: 'materiel'      },
]

const WIDE = new Set([1, 7, 13, 19])

export default function Gallery() {
  const [filter,   setFilter]   = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)

  const visible = filter === 'all' ? PHOTOS : PHOTOS.filter(p => p.category === filter)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.05 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <section id="gallery" className={styles.gallery} ref={ref}>
      <div className={`${styles.header} reveal`}>
        <div>
          <div className="section-tag">Nos réalisations</div>
          <h2>Galerie de Projets</h2>
          <p className="section-sub">
            Installations, matériel et solutions réalisés par notre équipe sur le terrain.
          </p>
        </div>
        <div className={styles.filters}>
          {FILTERS.map(f => (
            <button
              key={f.value}
              className={`${styles.filterBtn} ${filter === f.value ? styles.active : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`${styles.grid} reveal reveal-delay-1`}>
        {visible.map(photo => (
          <div
            key={photo.id}
            className={`${styles.item} ${WIDE.has(photo.id) ? styles.wide : ''}`}
            onClick={() => setLightbox(photo)}
          >
            <img src={photo.src} alt={photo.alt} className={styles.img} loading="lazy" />
            <div className={styles.overlay}>
              <span className={styles.overlayIcon}>🔍</span>
              <span className={styles.overlayCaption}>{photo.alt}</span>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
          <p className={styles.lightboxCaption}>{lightbox.alt}</p>
        </div>
      )}
    </section>
  )
}
