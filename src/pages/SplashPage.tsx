import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './SplashPage.css'

const SplashPage = () => {
  const navigate = useNavigate()
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => navigate('/login'), 500)
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className={`splash-page ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="logo-container">
          <div className="logo-circle">
            <svg viewBox="0 0 100 100" className="logo-svg">
              <path d="M50 10 L90 90 L10 90 Z" fill="var(--secondary)" />
              <circle cx="50" cy="45" r="8" fill="var(--primary)" />
            </svg>
          </div>
        </div>
        
        <h1 className="splash-title">Arris Schools</h1>
        <p className="splash-subtitle">Islamic Education Excellence</p>
        
        <div className="splash-tagline">
          <p className="arabic-text">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p className="tagline-text">Nurturing Faith, Knowledge & Character</p>
        </div>
        
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  )
}

export default SplashPage
