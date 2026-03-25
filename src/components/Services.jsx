import { useState, useEffect, useRef } from 'react'
import styles from './Services.module.css'

// Vidéosurveillance
import p01 from '../assets/images/p01.jpeg'
import p02 from '../assets/images/p02.jpeg'
import p03 from '../assets/images/p03.jpeg'
import p04 from '../assets/images/p04.jpeg'
import p06 from '../assets/images/p06.jpeg'
import p07 from '../assets/images/p07.jpeg'
import p08 from '../assets/images/p08.jpeg'
import p09 from '../assets/images/p09.jpeg'
import p12 from '../assets/images/p12.jpeg'
import p14 from '../assets/images/p14.jpeg'
import p16 from '../assets/images/p16.jpeg'
import p18 from '../assets/images/p18.jpeg'
import p19 from '../assets/images/p19.jpeg'
import p20 from '../assets/images/p20.jpeg'

// Informatique
import p05 from '../assets/images/p05.jpeg'
import p10 from '../assets/images/p10.jpeg'
import p11 from '../assets/images/p11.jpeg'
import p13 from '../assets/images/p13.jpeg'
import p15 from '../assets/images/p15.jpeg'
import p17 from '../assets/images/p17.jpeg'
import p21 from '../assets/images/p21.jpeg'
import p22 from '../assets/images/p22.jpeg'

// Médical (p23–p28 + March renamed p40–p52)
import p23 from '../assets/images/p23.jpeg'
import p24 from '../assets/images/p24.jpeg'
import p25 from '../assets/images/p25.jpeg'
import p26 from '../assets/images/p26.jpeg'
import p27 from '../assets/images/p27.jpeg'
import p28 from '../assets/images/p28.jpeg'
import p40 from '../assets/images/p40.jpeg'
import p41 from '../assets/images/p41.jpeg'
import p42 from '../assets/images/p42.jpeg'
import p43 from '../assets/images/p43.jpeg'
import p44 from '../assets/images/p44.jpeg'
import p45 from '../assets/images/p45.jpeg'
import p46 from '../assets/images/p46.jpeg'
import p47 from '../assets/images/p47.jpeg'
import p48 from '../assets/images/p48.jpeg'
import p49 from '../assets/images/p49.jpeg'
import p50 from '../assets/images/p50.jpeg'
import p51 from '../assets/images/p51.jpeg'
import p52 from '../assets/images/p52.jpeg'

// Développement Web
import web01 from '../assets/images/web01.jpg.jpg'
import web02 from '../assets/images/web02.jpg.jpg'
import web03 from '../assets/images/web03.jpg.jpg'
import web04 from '../assets/images/web04.jpg.jpg'
import web05 from '../assets/images/web05.jpg.jpg'
import web06 from '../assets/images/web06.jpg.jpg'
import web07 from '../assets/images/web07.jpg.jpg'
import web08 from '../assets/images/web08.jpg.jpg'
import web09 from '../assets/images/web09.jpg.jpg'

// Commerce (Feb renamed p29–p39, extra p53–p70)
import p29 from '../assets/images/p29.jpeg'
import p30 from '../assets/images/p30.jpeg'
import p31 from '../assets/images/p31.jpeg'
import p32 from '../assets/images/p32.jpeg'
import p33 from '../assets/images/p33.jpeg'
import p34 from '../assets/images/p34.jpeg'
import p35 from '../assets/images/p35.jpeg'
import p36 from '../assets/images/p36.jpeg'
import p37 from '../assets/images/p37.jpeg'
import p38 from '../assets/images/p38.jpeg'
import p39 from '../assets/images/p39.jpeg'
import p53 from '../assets/images/p53.jpeg'
import p54 from '../assets/images/p54.jpeg'
import p55 from '../assets/images/p55.jpeg'
import p56 from '../assets/images/p56.jpeg'
import p57 from '../assets/images/p57.jpeg'
import p58 from '../assets/images/p58.jpeg'
import p59 from '../assets/images/p59.jpeg'
import p60 from '../assets/images/p60.jpeg'
import p61 from '../assets/images/p61.jpeg'
import p62 from '../assets/images/p62.jpeg'
import p63 from '../assets/images/p63.jpeg'
import p64 from '../assets/images/p64.jpeg'
import p65 from '../assets/images/p65.jpeg'
import p66 from '../assets/images/p66.jpeg'
import p67 from '../assets/images/p67.jpeg'
import p68 from '../assets/images/p68.jpeg'
import p69 from '../assets/images/p69.jpeg'
import p70 from '../assets/images/p70.jpeg'

const WA_URL = `https://wa.me/237655550423?text=Bonjour%20High%20Tech%20Services%2C%20je%20souhaite%20un%20devis%20pour...`

const CATEGORIES = [
  {
    id: 'video',
    icon: '📷',
    num: '01',
    title: 'Vidéosurveillance',
    desc: 'Installation de caméras intérieures, extérieures, dôme, tube et PTZ. Enregistreurs DVR/NVR multi-caméras, détection de mouvement, accès à distance et moniteurs de contrôle.',
    images: [p04, p01, p12, p19, p06, p14, p18, p20, p03, p16, p08, p09, p02, p07],
  },
  {
    id: 'badges',
    icon: '🪪',
    num: '02',
    title: 'Sécurité & Badges',
    desc: 'Systèmes de contrôle d\'accès par badge, lecteurs RFID, alarmes, interphones et solutions de sécurité périmétrique pour entreprises et bâtiments.',
    images: [p01, p03, p08, p09, p14, p16, p19, p39, p40, p56],
  },
  {
    id: 'medical',
    icon: '🏥',
    num: '03',
    title: 'Installations Équipements Médicaux',
    desc: 'Installation, configuration et maintenance d\'équipements médicaux informatisés : postes de travail cliniques, réseaux hospitaliers, systèmes de gestion de patients.',
    images: [p68, p69, p70, p59, p58, p60, p61, p62, p65, p67],
  },
  {
    id: 'web',
    icon: '🌐',
    num: '04',
    title: 'Développement Web',
    desc: 'Création de sites vitrines, e-commerce et applications web sur mesure. Design moderne, responsive, optimisé SEO — adapté aux besoins des particuliers et entreprises.',
    images: [web01, web02, web03, web04, web05, web06, web07, web08, web09],
  },
  {
    id: 'info',
    icon: '💻',
    num: '05',
    title: 'Installations Informatiques, Dépannage Logiciel & Matériel',
    desc: 'Installation de systèmes informatiques, réseaux (Cat5e/Cat6, Wi-Fi, Starlink), dépannage matériel et logiciel, récupération de données, antivirus et mise à jour de programmes.',
    images: [p11, p13, p17, p05, p10, p15, p21, p22],
  },
  {
    id: 'commerce',
    icon: '🛒',
    num: '06',
    title: 'Commerce',
    desc: 'Vente de matériel informatique, caméras de surveillance, smartphones, accessoires et composants. Conseil personnalisé pour le meilleur rapport qualité-prix.',
    images: [p05, p18, p29, p13, p11, p36, p34, p57, p15, p21],
  },
]

export default function Services() {
  const [active,  setActive]  = useState(null)
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') { setLightbox(null); setActive(null) } }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const openCategory = (cat) => {
    if (cat.images.length === 0) {
      window.open(WA_URL, '_blank')
      return
    }
    setActive(cat)
  }

  return (
    <section id="services" className={styles.services} ref={ref}>
      <div className={`${styles.header} reveal`}>
        <div>
          <div className="section-tag">Ce que nous faisons</div>
          <h2>Nos Services</h2>
          <p className="section-sub" style={{ marginTop: '0.5rem' }}>
            Solutions technologiques complètes — particuliers &amp; entreprises.
          </p>
        </div>
        <a href={WA_URL} className="btn-outline" target="_blank" rel="noreferrer">
          Demander un devis →
        </a>
      </div>

      <div className={styles.grid}>
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className={`${styles.card} reveal ${styles.clickable}`}
            onClick={() => openCategory(cat)}
          >
            <span className={styles.num}>{cat.num}</span>
            <span className={styles.icon}>{cat.icon}</span>
            <h3 className={styles.title}>{cat.title}</h3>
            <p className={styles.desc}>{cat.desc}</p>
            {cat.images.length > 0 ? (
              <span className={styles.arrow}>Voir les photos →</span>
            ) : (
              <a href={WA_URL} className={styles.arrow} target="_blank" rel="noreferrer"
                onClick={e => e.stopPropagation()}>
                Nous contacter →
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Image modal */}
      {active && (
        <div className={styles.modal} onClick={() => setActive(null)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHead}>
              <span>{active.icon} {active.title}</span>
              <button className={styles.modalClose} onClick={() => setActive(null)}>✕</button>
            </div>
            <div className={styles.modalGrid}>
              {active.images.map((src, i) => (
                <div key={i} className={styles.modalItem} onClick={() => setLightbox(src)}>
                  <img src={src} alt={`${active.title} ${i + 1}`} className={styles.modalImg} loading="lazy" />
                  <div className={styles.modalOverlay}><span>🔍</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
          <img
            src={lightbox}
            alt=""
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
