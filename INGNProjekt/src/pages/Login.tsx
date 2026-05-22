import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/login.scss'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      setError('Venligst udfyld alle felter')
      return
    }

    if (!email.includes('@')) {
      setError('Venligst indtast en gyldig email')
      return
    }

    // Simuler login
    console.log('Login attempt:', { email, password })
    setError('')
    
    // Gem login status (bare lokalt for demo)
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userEmail', email)
    
    // Omdiriger til forsiden
    navigate('/')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>Log ind</h1>
          <p>Velkommen til INGN</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="din@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Adgangskode</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Log ind
          </button>
        </form>

        <div className="login-footer">
          <p>
            Har du ikke en konto? <a href="#">Opret en her</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
