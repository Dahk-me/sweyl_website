import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../contexts/theme'
import { IconSun, IconMoon, IconUser, IconArrow, IconX } from '../../components/Icons'
import logoSvg from '/assets/LogoSweyl.svg'
import LanguageSwitch from '../../components/LanguageSwitch'
import SiteSwitch from '../../components/SiteSwitch'
import { appUrl, clubSignupUrl, proUrl } from '../../lib/siteUrls'
import { ANCHORS, NAV } from '../copy'
import { ANALYTICS_ATTR } from '../../lib/usage'

/**
 * Le header, collé en haut tout au long de la page (refonte du 17/12/2026). Transparent sur la
 * photo du hero, il prend un fond dès qu'on défile. Sur ordinateur, il porte le menu par profil et
 * « Créer mon club » : le bouton reste à portée de main sans barre du bas. Sur téléphone, le logo,
 * le passage vers le Pro et un menu déroulant (75 % de l'écran au plus, fermé par un toucher
 * en dehors ou Échap) ; « Créer mon club » vit dans la barre du bas.
 */
const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 8h16M4 16h16" />
  </svg>
)

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation(['home', 'common'])
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const headerRef = React.useRef(null)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    document.documentElement.classList.toggle('h-menu-lock', open)
    if (!open) return undefined
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    // A tap below the menu closes it, and goes no further: it must not also follow a link of the
    // page underneath. Captured on the document because the open header carries a backdrop-filter,
    // which would confine a fixed backdrop to the header itself.
    const onOutside = e => {
      if (headerRef.current?.contains(e.target)) return
      e.preventDefault()
      e.stopPropagation()
      setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onOutside, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onOutside, true)
    }
  }, [open])

  const themeLabel = t(theme === 'dark' ? 'common:theme.light' : 'common:theme.dark')

  return (
    <header ref={headerRef} className={`h-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="h-header-bar">
        <a href={`#${ANCHORS.top}`} className="h-header-brand" aria-label="SWEYL" onClick={() => setOpen(false)}>
          <img src={logoSvg} alt="" />
          <span>SWEYL</span>
        </a>

        <nav className="h-header-nav" aria-label="Sweyl">
          {NAV.map(item => <a key={item.id} href={`#${item.anchor}`}>{t(`header.nav.${item.id}`)}</a>)}
        </nav>

        <div className="h-header-actions">
          <a href={appUrl()} className="h-header-app" data-attr={ANALYTICS_ATTR.app}>
            <IconUser size={15} />
            <span>{t('cta.app')}</span>
          </a>
          <LanguageSwitch compact />
          <button type="button" onClick={toggleTheme} className="h-header-theme" aria-label={themeLabel}>
            {theme === 'dark' ? <IconSun size={15} /> : <IconMoon size={15} />}
          </button>
          <SiteSwitch href={proUrl()} suffix="PRO" label="Sweyl Pro" />
          <a href={clubSignupUrl()} className="btn-primary h-header-cta" data-attr={ANALYTICS_ATTR.signupHeader}>
            {t('cta.label')}
            <IconArrow size={14} stroke={2} />
          </a>
          <button
            type="button"
            className="h-header-burger"
            aria-expanded={open}
            aria-controls="h-menu"
            aria-label={open ? t('header.close') : t('header.menu')}
            onClick={() => setOpen(o => !o)}
          >
            {open ? <IconX size={20} stroke={1.8} /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="h-menu" className="h-menu" hidden={!open}>
        <nav className="h-menu-nav" aria-label="Sweyl">
          {NAV.map(item => (
            <a key={item.id} href={`#${item.anchor}`} className="display" onClick={() => setOpen(false)}>
              {t(`header.nav.${item.id}`)}
            </a>
          ))}
        </nav>
        <div className="h-menu-foot">
          <a href={clubSignupUrl()} className="btn-primary">
            {t('cta.label')}
            <IconArrow size={14} stroke={2} />
          </a>
          <a href={appUrl()} className="btn-ghost"><IconUser size={15} />{t('cta.app')}</a>
          <div className="h-menu-prefs">
            <LanguageSwitch />
            <button type="button" onClick={toggleTheme} className="h-header-theme h-header-theme--label">
              {theme === 'dark' ? <IconSun size={15} /> : <IconMoon size={15} />}
              <span>{themeLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
