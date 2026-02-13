import { useMemo, useRef, useState } from 'react'
import './App.css'
import bg from './assets/bg.jpg'
import cat from './assets/cat.png'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [isNoFloating, setIsNoFloating] = useState(false)
  const buttonAreaRef = useRef(null)
  const noButtonRef = useRef(null)

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        id: index,
        left: `${Math.random() * 86 + 7}%`,
        delay: `${Math.random() * 1.6}s`,
        size: `${Math.random() * 16 + 12}px`,
        duration: `${Math.random() * 1.6 + 2.4}s`,
      })),
    [],
  )

  const moveNoButton = () => {
    const area = buttonAreaRef.current
    const button = noButtonRef.current
    if (!area || !button) return

    const areaRect = area.getBoundingClientRect()
    const buttonRect = button.getBoundingClientRect()
    const padding = 10
    const maxX = Math.max(padding, areaRect.width - buttonRect.width - padding)
    const maxY = Math.max(padding, areaRect.height - buttonRect.height - padding)
    const x = Math.random() * (maxX - padding) + padding
    const y = Math.random() * (maxY - padding) + padding

    setNoPosition({ x, y })
    setIsNoFloating(true)
  }

  const handleNoClick = () => {
    setNoCount((prev) => {
      const next = prev + 1
      if (next >= 5) {
        requestAnimationFrame(moveNoButton)
      }
      return next
    })
  }

  const yesScale = Math.min(1 + noCount * 0.18, 2.4)
  const noStyle = isNoFloating
    ? { left: `${noPosition.x}px`, top: `${noPosition.y}px` }
    : undefined

  return (
    <div className="page" style={{ '--bg-url': `url(${bg})` }}>
      <main className="card" ref={buttonAreaRef}>
        <img className="hero-cat" src={cat} alt="cute cat" />
        <h1 className="title edu-nsw-act-cursive">Will you be my Valentine?</h1>
        <p className="subtitle">You already know the answer.</p>

        <div className={`button-row ${isNoFloating ? 'escape-zone' : ''}`}>
          <button
            className="btn yes-btn"
            style={{ transform: `scale(${yesScale})` }}
            onClick={() => setIsModalOpen(true)}
          >
            Yes!
          </button>
          <button
            className={`btn no-btn ${isNoFloating ? 'no-floating' : ''}`}
            onClick={handleNoClick}
            ref={noButtonRef}
            style={noStyle}
          >
            No!
          </button>
        </div>
      </main>

      {isModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="heart-layer" aria-hidden="true">
              {hearts.map((heart) => (
                <span
                  key={heart.id}
                  className="heart"
                  style={{
                    left: heart.left,
                    animationDelay: heart.delay,
                    fontSize: heart.size,
                    animationDuration: heart.duration,
                  }}
                >
                  ♥
                </span>
              ))}
            </div>
            <img className="modal-cat" src={cat} alt="happy cat" />
            <h2 className="modal-title edu-nsw-act-cursive">
              I love you babi!, see you tomorrow
            </h2>
            <button
              className="btn close-btn"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
