import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { Check, ChevronDown, CircleX, ExternalLink, Wallet } from 'lucide-react'
import { walletConfig } from './wallet-config'

type WalletCard = (typeof walletConfig.student.cards)[number]

const [studentId, libraryCard] = walletConfig.student.cards
const cardOptions: { label: string; card?: WalletCard }[] = [
  { label: 'Bus Pass' },
  { label: studentId.label, card: studentId },
  { label: 'Meal Plan' },
  { label: 'My Digital Business Card' },
  { label: libraryCard.label, card: libraryCard },
]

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
      <h1 id="wallet-title" tabIndex={-1}>{copy.walletTitle}</h1>
      <button className="close-button" type="button" aria-label={copy.closeWallet} onClick={onClose}>
        <CircleX size={26} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </header>
  )
}

function CardSelector({ cardIndex, onChange }: { cardIndex: number; onChange: (index: number) => void }) {
  const { copy } = walletConfig
  const [expanded, setExpanded] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const optionsId = useId()

  useLayoutEffect(() => {
    if (expanded) optionRefs.current[cardIndex]?.focus()
  }, [expanded, cardIndex])

  function dismiss() {
    setExpanded(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  function handleOptionKey(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') event.preventDefault()
      dismiss()
      return
    }

    const current = optionRefs.current.indexOf(document.activeElement as HTMLButtonElement)
    const last = cardOptions.length - 1
    const target = {
      ArrowDown: Math.min(current + 1, last),
      ArrowUp: Math.max(current - 1, 0),
      Home: 0,
      End: last,
    }[event.key]
    if (target === undefined) return

    event.preventDefault()
    optionRefs.current[target]?.focus()
  }

  return (
    <>
      {expanded && <div className="card-selector-scrim" onClick={dismiss} aria-hidden="true" />}
      <div className="card-selector">
        <button
          className="card-trigger"
          type="button"
          ref={triggerRef}
          aria-label={`${copy.cardSelector}: ${cardOptions[cardIndex].label}`}
          aria-haspopup="listbox"
          aria-expanded={expanded}
          aria-controls={expanded ? optionsId : undefined}
          onClick={() => setExpanded(!expanded)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault()
              setExpanded(true)
              optionRefs.current[cardIndex]?.focus()
            } else if (expanded && event.key === 'Escape') {
              event.preventDefault()
              dismiss()
            }
          }}
        >
          <span>{cardOptions[cardIndex].label}</span>
          <ChevronDown size={19} strokeWidth={2} aria-hidden="true" />
        </button>
        {expanded && (
          <ul className="card-options" id={optionsId} role="listbox" aria-label={copy.cardSelector} onKeyDown={handleOptionKey}>
            {cardOptions.map(({ label }, index) => (
              <li key={label} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={index === cardIndex}
                  tabIndex={-1}
                  ref={(element) => { optionRefs.current[index] = element }}
                  onClick={() => {
                    onChange(index)
                    dismiss()
                  }}
                >
                  <span>{label}</span>
                  {index === cardIndex && <Check size={20} strokeWidth={2} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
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
    <img className="services-code" src={copy.servicesCode} alt={copy.servicesCodeAlt} width="136" height="136" />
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
      {dateFormat.format(now)} {timeFormat.format(now)}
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
        <ExternalLink size={15} strokeWidth={1.8} aria-hidden="true" />
        <span>{copy.contact}</span>
      </a>
    </footer>
  )
}

function WalletModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [cardIndex, setCardIndex] = useState(1)
  const card = cardOptions[cardIndex].card

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      if (scrollRef.current) scrollRef.current.scrollTop = 0
      dialog.querySelector<HTMLElement>('#wallet-title')?.focus({ preventScroll: true })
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
        {card && <DiagonalBackground />}
        {open && <CardSelector cardIndex={cardIndex} onChange={setCardIndex} />}
        {card ? (
          <>
            <StudentPortrait />
            <StudentInformation />
            <StudentServicesCode />
            <ReferenceDetails card={card} />
            <WalletFooter />
          </>
        ) : <p className="card-placeholder">{walletConfig.copy.cardUnavailable}</p>}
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
