import { useEffect, useRef } from 'react'

export function EvidenceDrawer({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )).filter(element => element.getAttribute('aria-hidden') !== 'true')
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => { window.removeEventListener('keydown', onKeyDown); previouslyFocused?.focus() }
  }, [onClose])
  return <div className="drawer-backdrop" onClick={onClose}>
    <aside ref={dialogRef} className="evidence-drawer" role="dialog" aria-modal="true" aria-label="Data and methods" onClick={(event) => event.stopPropagation()}>
      <div className="drawer-header"><span>DATA &amp; METHODS / 00</span><button ref={closeRef} onClick={onClose} aria-label="Close data and methods">×</button></div>
      <p className="drawer-overline">EVIDENCE REGISTER</p><h2>What you are<br /><em>looking at.</em></h2>
      <p>The district composition is original, synthetic geometry. Facility labels are research archetypes. No live telemetry, mapped utility lines, weather feed, or energy calculation is displayed in this phase.</p>
      <div className="drawer-fact"><span>SCENE</span><strong>SYNTHETIC VISUAL MOCK</strong></div>
      <div className="drawer-fact"><span>LOCATION</span><strong>BISHKEK CONTEXT, NOT SURVEYED GEOMETRY</strong></div>
      <div className="drawer-fact"><span>SIMULATION</span><strong>TYPE CONTRACT PREPARED; BACKEND PENDING</strong></div>
      <div className="drawer-fact"><span>NEXT VERIFIED GATE</span><strong>ITERATION 01 · PHYSICS VERTICAL SLICE</strong></div>
      <button className="drawer-close" onClick={onClose}>CLOSE REGISTER ↗</button>
    </aside>
  </div>
}
