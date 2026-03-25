import { useState, useEffect, useRef } from 'react'
import styles from './Commerce.module.css'

import c01 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.22 AM.jpeg'
import c02 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.22 AM (1).jpeg'
import c03 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.23 AM.jpeg'
import c04 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.23 AM (1).jpeg'
import c05 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.24 AM.jpeg'
import c06 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.24 AM (1).jpeg'
import c07 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.24 AM (2).jpeg'
import c08 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.25 AM.jpeg'
import c09 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.25 AM (1).jpeg'
import c10 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.26 AM.jpeg'
import c11 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.27 AM.jpeg'
import c12 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.27 AM (1).jpeg'
import c13 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.28 AM.jpeg'
import c14 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.28 AM (1).jpeg'
import c15 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.29 AM.jpeg'
import c16 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.29 AM (1).jpeg'
import c17 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.30 AM.jpeg'
import c18 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.30 AM (1).jpeg'
import c19 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.31 AM.jpeg'
import c20 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.32 AM.jpeg'
import c21 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.33 AM (1).jpeg'
import c22 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.34 AM.jpeg'
import c23 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.34 AM (1).jpeg'
import c24 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.35 AM.jpeg'
import c25 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.35 AM (1).jpeg'
import c26 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.36 AM.jpeg'
import c27 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.36 AM (1).jpeg'
import c28 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.38 AM.jpeg'
import c29 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.39 AM.jpeg'
import c30 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.40 AM.jpeg'
import c31 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.40 AM (1).jpeg'
import c32 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.40 AM (2).jpeg'
import c33 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.41 AM.jpeg'
import c34 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.41 AM (1).jpeg'
import c35 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.41 AM (2).jpeg'
import c36 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.42 AM.jpeg'
import c37 from '../assets/images/WhatsApp Image 2026-02-26 at 10.14.43 AM.jpeg'

const WA_URL = `https://wa.me/237655550423?text=Bonjour%20High%20Tech%20Services%2C%20je%20souhaite%20commander...`

const PRODUCTS = [
  c01, c02, c03, c04, c05, c06, c07, c08, c09, c10,
  c11, c12, c13, c14, c15, c16, c17, c18, c19, c20,
  c21, c22, c23, c24, c25, c26, c27, c28, c29, c30,
  c31, c32, c33, c34, c35, c36, c37,
]

export default function Commerce() {
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)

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
    <section id="commerce" className={styles.commerce} ref={ref}>
      <div className={`${styles.header} reveal`}>
        <div>
          <div className="section-tag">Nos produits</div>
          <h2>Commerce</h2>
          <p className="section-sub" style={{ marginTop: '0.5rem' }}>
            Découvrez notre gamme de produits disponibles à la vente — matériel informatique, caméras, accessoires et plus.
          </p>
        </div>
        <a href={WA_URL} className="btn-outline" target="_blank" rel="noreferrer">
          Commander →
        </a>
      </div>

      <div className={`${styles.grid} reveal reveal-delay-1`}>
        {PRODUCTS.map((src, i) => (
          <div key={i} className={styles.item} onClick={() => setLightbox(src)}>
            <img src={src} alt={`Produit ${i + 1}`} className={styles.img} loading="lazy" />
            <div className={styles.overlay}>
              <span className={styles.overlayIcon}>🔍</span>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
          <img
            src={lightbox}
            alt="Produit"
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
