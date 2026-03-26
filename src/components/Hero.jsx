import styles from './Hero.module.css'
import heroBg from '../assets/images/p03.jpeg'  // Hikvision monitor multi-cam

const WA_URL = `https://wa.me/237655550423?text=Bonjour%20High%20Tech%20Services%2C%20je%20voudrais%20un%20devis%20pour...`

const stats = [
  { num: '2000+', label: 'Clients servis' },
  { num: '2020', label: 'Fondée en' },
  { num: '24/7', label: 'Support'       },
  { num: '98%',  label: 'Satisfaction'  },
]

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Actual photo background with dark overlay */}
      <div className={styles.heroBg} style={{ backgroundImage: `url(${heroBg})` }} />
      <div className={styles.overlay} />

      <div className={styles.grid} />
      <div className={styles.glow} />
      <div className={styles.scanline} />

      <div className={styles.content}>
        <div className={styles.tag}>
          <span className={styles.dot} />
          Votre Expert Tech de Confiance · Yaoundé, Ngousso
        </div>

        <h1 className={styles.title}>
          <span className={styles.accent}>
            High-Tech Services
            <span className={styles.accentUnderline} />
          </span>
        </h1>

        <p className={styles.sub}>
          Sécurisez, connectez et équipez votre espace avec les meilleures solutions technologiques.
          Vidéosurveillance, réseaux, équipements médicaux, développement web et bien plus —
          <strong style={{color:'var(--blue)'}}> livrés chez vous, installés par des experts.</strong>
        </p>

        <div className={styles.btns}>
          <a href={WA_URL} className="btn-primary" target="_blank" rel="noreferrer">
            💬 Devis Gratuit Maintenant
          </a>
          <a href="#services" className="btn-outline">
            Découvrir nos Services →
          </a>
        </div>

        <div className={styles.stats}>
          {stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${styles.corner} ${styles.cornerTL}`} />
      <div className={`${styles.corner} ${styles.cornerBR}`} />
    </section>
  )
}
