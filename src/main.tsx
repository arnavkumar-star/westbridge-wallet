import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ChevronDown, ExternalLink, Wallet, X } from 'lucide-react'
import { walletConfig } from './wallet-config'

type WalletCard = (typeof walletConfig.student.cards)[number]

function UniversityEmblem() {
  return (
    <span className="university-emblem" aria-hidden="true">
      <img src={walletConfig.university.lettermark} alt="" />
    </span>
  )
}

function WalletHeader({ onClose }: { onClose: () => void }) {
  const { copy } = walletConfig
  return (
    <header className="wallet-header">
      <h1 id="wallet-title">{copy.walletTitle}</h1>
      <button className="close-button" type="button" aria-label={copy.closeWallet} onClick={onClose}>
        <X size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </header>
  )
}

function CardSelector({ cardIndex, onChange }: { cardIndex: number; onChange: (index: number) => void }) {
  const { copy, student } = walletConfig
  return (
    <div className="card-selector">
      <select aria-label={copy.cardSelector} value={cardIndex} onChange={(event) => onChange(Number(event.target.value))}>
        {student.cards.map((card, index) => (
          <option key={card.reference} value={index}>{card.label}</option>
        ))}
      </select>
      <ChevronDown size={20} strokeWidth={1.85} aria-hidden="true" />
    </div>
  )
}

function DiagonalBackground() {
  return <div className="diagonal-background" aria-hidden="true" />
}

function StudentPortrait() {
  const { portrait, portraitAlt } = walletConfig.student
  return (
    <div className="portrait">
      <div className="portrait-ring">
        <img src={portrait} alt={portraitAlt} width="640" height="640" />
      </div>
      <UniversityEmblem />
    </div>
  )
}

function StudentInformation() {
  const { name, academicStatus } = walletConfig.student
  return (
    <div className="student-information">
      <h2>{name}</h2>
      <p>{academicStatus}</p>
    </div>
  )
}

function StudentServicesCode() {
  const { copy } = walletConfig
  return (
    <figure className="services-code">
      <img src={copy.servicesCode} alt={copy.servicesCodeAlt} width="136" height="136" />
      <figcaption>{copy.servicesTitle}</figcaption>
    </figure>
  )
}

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

function LiveTimestamp() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timeout: number

    function update() {
      const current = new Date()
      setNow(current)
      timeout = window.setTimeout(update, 60_000 - current.getTime() % 60_000)
    }

    update()
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <time className="display-timestamp" dateTime={now.toISOString()}>
      {dateFormat.format(now)} · {timeFormat.format(now)}
    </time>
  )
}

function ReferenceDetails({ card }: { card: WalletCard }) {
  const { copy } = walletConfig
  return (
    <div className="reference-details">
      <LiveTimestamp />
      <div aria-live="polite">
        <p className="reference-number">{card.reference}</p>
        <p className="expiration">{copy.expires} <time dateTime={card.expires}>{card.expires}</time></p>
      </div>
    </div>
  )
}

function WalletFooter() {
  const { copy } = walletConfig
  return (
    <footer className="wallet-footer">
      <p>{copy.disclaimer}</p>
      <a href={copy.contactUrl} target="_blank" rel="noopener noreferrer">
        <span>{copy.contact}</span>
        <ExternalLink size={15} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </footer>
  )
}

function WalletModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [cardIndex, setCardIndex] = useState(0)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      className="wallet-modal"
      aria-labelledby="wallet-title"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <WalletHeader onClose={onClose} />
      <div className="wallet-content" ref={scrollRef} tabIndex={0} role="region" aria-labelledby="wallet-title">
        <DiagonalBackground />
        <CardSelector cardIndex={cardIndex} onChange={setCardIndex} />
        <StudentPortrait />
        <StudentInformation />
        <StudentServicesCode />
        <ReferenceDetails card={walletConfig.student.cards[cardIndex]} />
        <WalletFooter />
      </div>
    </dialog>
  )
}

function UniversityApp() {
  const [walletOpen, setWalletOpen] = useState(true)
  const openButton = useRef<HTMLButtonElement>(null)
  const { university, student, copy } = walletConfig
  const servicesPage = new URLSearchParams(window.location.search).get('view') === 'student-services'

  useLayoutEffect(() => {
    if (!walletOpen) openButton.current?.focus({ preventScroll: true })
  }, [walletOpen])

  return (
    <div className="app-shell">
      <main className="dashboard">
        <div className="dashboard-brand">
          <UniversityEmblem />
          <span>{university.name}</span>
        </div>
        {servicesPage ? (
          <div className="dashboard-content">
            <h1>{copy.servicesTitle}</h1>
            <p>{copy.servicesDescription}</p>
          </div>
        ) : (
          <div className="dashboard-content">
            <h1>{copy.dashboardGreeting} {student.givenName}</h1>
            <button ref={openButton} className="open-button" type="button" onClick={() => setWalletOpen(true)}>
              <Wallet size={20} aria-hidden="true" />
              {copy.openWallet}
            </button>
          </div>
        )}
      </main>
      {!servicesPage && <WalletModal open={walletOpen} onClose={() => setWalletOpen(false)} />}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<UniversityApp />)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./sw.js')
    } catch (error) {
      console.warn('Service worker registration failed:', error)
    }
  })
}
