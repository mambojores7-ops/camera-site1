import { useState, useEffect, useRef } from 'react'
import styles from './Commerce.module.css'

import c01 from '../assets/images/p23.jpeg'
import c02 from '../assets/images/p24.jpeg'
import c03 from '../assets/images/p25.jpeg'
import c04 from '../assets/images/p26.jpeg'
import c05 from '../assets/images/p27.jpeg'
import c06 from '../assets/images/p28.jpeg'
import c07 from '../assets/images/p29.jpeg'
import c08 from '../assets/images/p30.jpeg'
import c09 from '../assets/images/p31.jpeg'
import c10 from '../assets/images/p32.jpeg'
import c11 from '../assets/images/p33.jpeg'
import c12 from '../assets/images/p34.jpeg'
import c13 from '../assets/images/p35.jpeg'
import c14 from '../assets/images/p36.jpeg'
import c15 from '../assets/images/p37.jpeg'
import c16 from '../assets/images/p38.jpeg'
import c17 from '../assets/images/p39.jpeg'
import c18 from '../assets/images/p40.jpeg'
import c19 from '../assets/images/p41.jpeg'
import c20 from '../assets/images/p42.jpeg'
import c21 from '../assets/images/p43.jpeg'
import c22 from '../assets/images/p44.jpeg'
import c23 from '../assets/images/p45.jpeg'
import c24 from '../assets/images/p46.jpeg'
import c25 from '../assets/images/p47.jpeg'
import c26 from '../assets/images/p48.jpeg'
import c27 from '../assets/images/p49.jpeg'
import c28 from '../assets/images/p50.jpeg'
import c29 from '../assets/images/p51.jpeg'
import c30 from '../assets/images/p52.jpeg'
import c31 from '../assets/images/p53.jpeg'
import c32 from '../assets/images/p54.jpeg'
import c33 from '../assets/images/p55.jpeg'
import c34 from '../assets/images/p56.jpeg'
import c35 from '../assets/images/p57.jpeg'
import c36 from '../assets/images/p58.jpeg'
import c37 from '../assets/images/p59.jpeg'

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
