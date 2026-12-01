import { useEffect, useState, type FormEvent } from 'react'

interface MemberLoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export function MemberLoginModal({ isOpen, onClose }: MemberLoginModalProps) {
  const [memberId, setMemberId] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!memberId.trim()) return
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setMemberId('')
    onClose()
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-login-title"
      onClick={handleClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal__close"
          onClick={handleClose}
          aria-label="Close member login"
        >
          &times;
        </button>

        <p className="modal__eyebrow">Thika Sports Club</p>
        <h2 id="member-login-title" className="modal__title">
          Member Portal
        </h2>

        {submitted ? (
          <p className="modal__note">
            Member portal authentication will be connected once backend access is
            configured.
          </p>
        ) : (
          <form className="modal__form" onSubmit={handleSubmit}>
            <label className="modal__field">
              <span className="modal__label">Membership Number</span>
              <input
                type="text"
                className="modal__input"
                placeholder="e.g. TSP-1922"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                required
              />
            </label>

            <label className="modal__field">
              <span className="modal__label">Passcode</span>
              <input
                type="password"
                className="modal__input"
                placeholder="Enter passcode"
                required
              />
            </label>

            <button type="submit" className="modal__submit">
              Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
