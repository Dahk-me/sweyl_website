import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../contexts/theme'
import { useMobile } from '../hooks/useMobile'
import { IconSun, IconMoon } from '../components/Icons'
import logoSvg from '/assets/LogoSweyl.svg'
import LanguageSwitch from '../components/LanguageSwitch'
import { CONTACT_EMAIL } from '../lib/leadOptions'

/** Order of the in-app steps; their texts live in `accountDeletion.json`. */
const STEPS = ['open', 'settings', 'delete', 'confirm']
/** What disappears and what the club keeps (`specs/PublicationStores.md` §13.1, D4). */
const DELETED = ['account', 'email', 'photo', 'notifications', 'push', 'attachments', 'own']
const KEPT = ['name', 'stats', 'attendance', 'coach']

/**
 * The public account deletion page Google Play requires (`specs/PublicationStores.md` §4.3): how to
 * delete one's account inside the app, how to ask for it without the app, and what is kept.
 * The header copies the support page's one, to be shared when both live on `main`.
 */
export default function AccountDeletion() {
  const { theme, toggleTheme } = useTheme()
  const mobile = useMobile()
  const { t, i18n } = useTranslation('accountDeletion')
  const { t: tCommon } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('title')} · SWEYL`
  }, [t, i18n.language])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const sectionTitle = { fontFamily: "'Archivo Narrow', sans-serif", fontWeight: 700, fontSize: mobile ? '18px' : '20px', marginTop: '48px', marginBottom: '16px', color: 'var(--fg)' }
  const paragraph = { fontSize: mobile ? '14px' : '15px', color: 'var(--fg-2)', lineHeight: 1.75, marginBottom: '16px' }
  const list = { ...paragraph, paddingLeft: '20px' }

  return (
    <>
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--line)',
        background: 'var(--bg-glass)',
      }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto', padding: mobile ? '0 20px' : '0 32px', height: mobile ? '56px' : '72px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <img src={logoSvg} alt="SWEYL" style={{ height: '22px', width: 'auto', filter: theme === 'light' ? 'none' : 'brightness(0) invert(1)' }} />
            {!mobile && <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '20px', fontWeight: 600, letterSpacing: '0.3em', color: 'var(--fg)' }}>SWEYL</span>}
          </Link>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {mobile && <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '20px', fontWeight: 600, letterSpacing: '0.3em', color: 'var(--fg)' }}>SWEYL</span>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: mobile ? '8px' : '16px', flexShrink: 0 }}>
            <LanguageSwitch compact={mobile} />
            <button
              onClick={toggleTheme}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: 'transparent', border: '1px solid var(--line-2)',
                color: 'var(--fg)', padding: mobile ? '8px 10px' : '10px 14px',
                fontSize: '11px', borderRadius: '999px',
                transition: 'color 0.3s, border-color 0.3s', cursor: 'pointer',
              }}
            >
              {theme === 'dark' ? <IconSun size={14} /> : <IconMoon size={14} />}
              {!mobile && ` ${tCommon(theme === 'dark' ? 'theme.light' : 'theme.dark')}`}
            </button>
            <Link to="/" className="btn-ghost" style={{ padding: mobile ? '10px 14px' : '10px 18px', fontSize: '12px', gap: '8px' }}>
              <span aria-hidden="true">←</span>{tCommon(mobile ? 'legal.back' : 'legal.backLong')}
            </Link>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '760px', margin: '0 auto', padding: mobile ? '60px 20px 100px' : '80px 32px 120px' }}>
        <h1 className="display" style={{ fontSize: mobile ? 'clamp(36px,10vw,56px)' : 'clamp(40px,5vw,64px)', marginBottom: '24px' }}>{t('title')}</h1>
        <p style={paragraph}>{t('lead')}</p>

        <h2 style={sectionTitle}>{t('inAppTitle')}</h2>
        <ol style={list}>
          {STEPS.map(step => <li key={step}>{t(`steps.${step}`)}</li>)}
        </ol>
        <p style={paragraph}>{t('president')}</p>

        <h2 style={sectionTitle}>{t('byEmailTitle')}</h2>
        <p style={paragraph}>{t('byEmail')}</p>
        <p style={paragraph}>
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--primary)', fontSize: mobile ? '18px' : '22px', fontWeight: 600 }}>{CONTACT_EMAIL}</a>
        </p>

        <h2 style={sectionTitle}>{t('deletedTitle')}</h2>
        <ul style={list}>
          {DELETED.map(item => <li key={item}>{t(`deleted.${item}`)}</li>)}
        </ul>

        <h2 style={sectionTitle}>{t('keptTitle')}</h2>
        <p style={paragraph}>{t('keptLead')}</p>
        <ul style={list}>
          {KEPT.map(item => <li key={item}>{t(`kept.${item}`)}</li>)}
        </ul>
        <p style={paragraph}>{t('return')}</p>
      </main>

      <footer style={{ borderTop: '1px solid var(--line)', padding: '24px 32px', textAlign: 'center' }}>
        <span className="mono" style={{ fontSize: '10px', color: 'var(--fg-4)', letterSpacing: '0.12em' }}>© 2026 SWEYL</span>
      </footer>
    </>
  )
}
