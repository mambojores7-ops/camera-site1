import { useEffect, useRef } from 'react'
import styles from './About.module.css'
import techPhoto from '../assets/images/about.jpeg'   // technician installing cam

const features = [
  { icon: '📷', title: 'Vidéosurveillance HD / 4K',  desc: 'Caméras intérieures, extérieures, dôme, PTZ — vision nocturne, accès à distance, enregistrement continu.' },
  { icon: '🪪', title: 'Sécurité & Contrôle d\'Accès', desc: 'Badges RFID, alarmes, interphones et systèmes de sécurité périmétrique pour entreprises et bâtiments.' },
  { icon: '🏥', title: 'Équipements Médicaux',       desc: 'Installation et configuration de postes cliniques, réseaux hospitaliers et systèmes de gestion médicale.' },
  { icon: '🌐', title: 'Développement Web',          desc: 'Sites vitrines, e-commerce et applications sur mesure — design moderne, rapide et optimisé SEO.' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={styles.inner}>

        {/* image */}
        <div className={`${styles.imgWrap} reveal`}>
          <div className={styles.cornerTL} />
          <img src={techPhoto} alt="Technicien High Tech Services" className={styles.img} />
          <div className={styles.cornerBR} />
          <div className={styles.badge}>
            <span className={styles.badgeNum}>2020</span>
            <span className={styles.badgeLabel}>depuis</span>
          </div>
        </div>

        {/* text */}
        <div>
          <div className="reveal">
            <div className="section-tag">À propos de nous</div>
            <h2>La Technologie<br />au Service de Votre Quotidien</h2>
            <p className="section-sub">
              <strong style={{color:'var(--white)'}}>High-Tech Services</strong> est votre partenaire technologique
              de référence au Cameroun. Depuis 2020, nous transformons les espaces
              de vie et de travail avec des solutions sur mesure — de la vidéosurveillance
              aux équipements médicaux, en passant par le développement web.
            </p>
            <p className="section-sub" style={{marginTop:'1rem'}}>
              Nous ne vendons pas juste du matériel.
              <em style={{color:'var(--blue)'}}> Nous livrons la tranquillité d\'esprit.</em> Devis
              gratuit, intervention rapide, suivi personnalisé — parce que votre satisfaction
              est notre meilleure publicité.
            </p>
          </div>

          <div className={`${styles.features} reveal reveal-delay-1`}>
            {features.map(f => (
              <div key={f.title} className={styles.feature}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <div>
                  <div className={styles.featureTitle}>{f.title}</div>
                  <div className={styles.featureDesc}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
