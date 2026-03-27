import styles from './Footer.module.css'
import logo from '../assets/images/logo.jpeg'

const WA_NUM = '237655550423'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <>
      <a
        href={`https://wa.me/${WA_NUM}?text=Bonjour%2C%20je%20souhaite%20un%20devis%20pour...`}
        className={styles.floatWa}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        💬
      </a>

      <footer className={styles.footer}>
        <div className={styles.brand}>
          <img src={logo} alt="High Tech Services" className={styles.logoImg} />
          <div className={styles.tagline}>Commerce, Dépanage &amp;Installation Informatique</div>
        </div>

        <nav className={styles.links}>
          <a href="#about">À propos</a>
          <a href="#services">Services</a>
          <a href="#gallery">Galerie</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className={styles.right}>
          <div className={styles.phone}>📞 +237 655 550 423</div>
          <div className={styles.copy}>© {year} High Tech Services. Tous droits réservés.</div>
        </div>
      </footer>
    </>
  )
}
