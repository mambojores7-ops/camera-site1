import { useState, useEffect, useRef } from 'react'
import styles from './Contact.module.css'

const PHONE1  = '+237 655 550 423'
const PHONE2  = '+237 620 219 165'
const EMAIL   = 'hightechservices2@gmail.com'
const ADDRESS = 'Yaoundé, Ngousso, Cameroun'
const WA_NUM  = '237655550423'

const SERVICE_OPTIONS = [
  'Installation de caméras',
  'Réseau & Infrastructure',
  'Vente de matériel IT',
  'Starlink & Satellite',
  'Enregistreur DVR / NVR',
  'Dépannage matériel / logiciel',
  'Récupération de données',
  'Configuration antivirus',
  'Maintenance & SAV',
  'Autre',
]

const INFO = [
  { icon: '📞', label: 'Téléphone',    value: `${PHONE1} / ${PHONE2}` },
  { icon: '💬', label: 'WhatsApp',     value: PHONE1                  },
  { icon: '📧', label: 'Email',        value: EMAIL                   },
  { icon: '📍', label: 'Localisation', value: ADDRESS                 },
]

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = () => {
    const text = encodeURIComponent(
      `Bonjour High Tech Services !\n\nNom: ${form.name}\nTéléphone: ${form.phone}\nService: ${form.service || 'Non précisé'}\nBesoin: ${form.message}`
    )
    window.open(`https://wa.me/${WA_NUM}?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={`${styles.heading} reveal`}>
        <div className="section-tag">Nous contacter</div>
        <h2>Parlez-nous de<br />votre projet</h2>
      </div>

      <div className={styles.inner}>
        <div className={`${styles.info} reveal`}>
          <p className="section-sub">
            Intéressé par nos services ? Contactez-nous pour un <strong style={{color:'var(--white)'}}>devis gratuit</strong>.
            Nous venons évaluer vos besoins et vous proposons la meilleure solution adaptée à votre budget.
          </p>
          <div className={styles.infoList}>
            {INFO.map(item => (
              <div key={item.label} className={styles.infoItem}>
                <div className={styles.infoIcon}>{item.icon}</div>
                <div>
                  <div className={styles.infoLabel}>{item.label}</div>
                  <div className={styles.infoValue}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.callout}>
            <span className={styles.calloutIcon}>🎯</span>
            <div>
              <div className={styles.calloutTitle}>Devis gratuit, sans engagement</div>
              <div className={styles.calloutDesc}>Nous nous déplaçons chez vous pour évaluer vos besoins avant tout engagement.</div>
            </div>
          </div>
        </div>

        <div className={`${styles.formCard} reveal reveal-delay-2`}>
          <div className={styles.formTitle}>Demande de Devis Gratuit</div>

          <div className={styles.formGroup}>
            <label>Votre nom</label>
            <input type="text" placeholder="Jean Dupont" value={form.name} onChange={set('name')} />
          </div>
          <div className={styles.formGroup}>
            <label>Téléphone / WhatsApp</label>
            <input type="tel" placeholder="+237 6XX XXX XXX" value={form.phone} onChange={set('phone')} />
          </div>
          <div className={styles.formGroup}>
            <label>Type de service</label>
            <select value={form.service} onChange={set('service')}>
              <option value="">Sélectionnez un service…</option>
              {SERVICE_OPTIONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Votre besoin</label>
            <textarea
              placeholder="Décrivez brièvement votre projet…"
              rows={4}
              value={form.message}
              onChange={set('message')}
            />
          </div>

          <button className={styles.submitBtn} onClick={handleSubmit}>
            {sent ? '✓ Redirection WhatsApp…' : 'Envoyer ma demande'}
          </button>

          <a
            href={`https://wa.me/${WA_NUM}?text=Bonjour%2C%20je%20souhaite%20un%20devis%20pour...`}
            className={`${styles.waBtn} btn-wa`}
            target="_blank"
            rel="noreferrer"
          >
            💬 Écrire directement sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}