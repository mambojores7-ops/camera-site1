import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'
import logo from '../assets/images/logo.jpeg'

const links = [
  { label: 'À propos',  href: '#about'    },
  { label: 'Services',  href: '#services' },
  { label: 'Galerie',   href: '#gallery'  },
  { label: 'Contact',   href: '#contact'  },
]

const WA_URL = `https://wa.me/237655550423?text=Bonjour%20High%20Tech%20Services%2C%20je%20souhaite%20un%20devis%20pour...`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active,   setActive]   = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = ['about', 'services', 'gallery', 'contact']
      const y = window.scrollY + 140
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActive(id); break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#hero" className={styles.logoWrap}>
          <img src={logo} alt="High Tech Services" className={styles.logoImg} />
        </a>

        <ul className={styles.links}>
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`${styles.link} ${active === l.href.slice(1) ? styles.activeLink : ''}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={WA_URL} className={styles.cta} target="_blank" rel="noreferrer">
              Devis Gratuit
            </a>
          </li>
        </ul>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        <button className={styles.mobileClose} onClick={close}>✕</button>
        <img src={logo} alt="HTS" style={{width:'120px', borderRadius:'4px', marginBottom:'1rem'}} />
        {links.map(l => (
          <a key={l.href} href={l.href} className={styles.mobileLink} onClick={close}>
            {l.label}
          </a>
        ))}
        <a href={WA_URL} className="btn-primary" onClick={close} target="_blank" rel="noreferrer">
          💬 Devis Gratuit
        </a>
      </div>
    </>
  )
}
