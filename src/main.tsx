import { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ChevronDown, ExternalLink, Wallet, X } from 'lucide-react'
import { walletConfig } from './wallet-config'

type WalletCard = (typeof walletConfig.student.cards)[number]

function UniversityEmblem() {
  return (
    <span className="university-emblem" aria-hidden="true">
      <span className="university-lettermark">{walletConfig.university.lettermark}</span>
    </span>
  )
}

function DemoBadge() {
  return <span className="demo-badge">{walletConfig.copy.demo}</span>
}

function WalletHeader({ onClose }: { onClose: () => void }) {
  const { copy } = walletConfig
  return (
    <header className="wallet-header">
      <h1 id="wallet-title">{copy.walletTitle}</h1>
      <DemoBadge />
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

// The tiles are a fixed illustration and do not encode card data.
const tilePattern = [
  '1101010110',
  '1010111001',
  '0110010111',
  '1001110100',
  '1100101011',
  '0101101100',
  '1011000110',
  '0110111001',
]

function DemoCode() {
  return (
    <div className="demo-code">
      <div className="demo-code-pattern" aria-hidden="true">
        {tilePattern.flatMap((row, y) =>
          Array.from(row, (tile, x) => (
            <span className={tile === '1' ? 'filled' : undefined} key={`${x}-${y}`} />
          )),
        )}
      </div>
      <span>{walletConfig.copy.demoCode}</span>
    </div>
  )
}

function ReferenceDetails({ card }: { card: WalletCard }) {
  const { student, copy } = walletConfig
  return (
    <div className="reference-details" aria-live="polite">
      <time className="display-timestamp" dateTime={student.timestampDateTime}>{student.displayTimestamp}</time>
      <p className="reference-number">{card.reference}</p>
      <p className="expiration">{copy.expires} <time dateTime={card.expires}>{card.expires}</time></p>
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
        <DemoCode />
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
          <DemoBadge />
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
