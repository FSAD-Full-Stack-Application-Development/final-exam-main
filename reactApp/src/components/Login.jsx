import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login(props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSignupMode, setIsSignupMode] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigator = useNavigate()

  const handleSubmit = async() => {
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    setIsSubmitting(true)
    setError('')

    const endpoint = isSignupMode ? '/users/register' : '/users/login'
    
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Request failed')
        setIsSubmitting(false)
        return
      }

      if (isSignupMode) {
        alert('Account created successfully! Please log in.')
        setIsSignupMode(false)
        setEmail('')
        setPassword('')
        setIsSubmitting(false)
      } else {
        localStorage.setItem('token', data.token)
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user))
        }
        navigator('/projects')
      }
    } catch (err) {
      setError('Network error. Please try again.')
      setIsSubmitting(false)
    }
  }

  const toggleMode = () => {
    setIsSignupMode(!isSignupMode)
    setError('')
    setEmail('')
    setPassword('')
  }

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>{isSignupMode ? 'Sign Up' : 'Sign In'}</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label>Email</label>
        <input 
          type="email"
          name='email' 
          value={email} 
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Password</label>
        <input 
          type='password' 
          name='password' 
          value={password} 
          onChange={e => setPassword(e.target.value)}
          placeholder="Min 6 characters"
          style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <button 
        onClick={handleSubmit} 
        disabled={isSubmitting}
        style={{ 
          width: '100%', 
          padding: '10px', 
          backgroundColor: isSubmitting ? '#ccc' : '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
          fontSize: '16px'
        }}
      >
        {isSubmitting ? (isSignupMode ? 'Creating Account...' : 'Signing in...') : (isSignupMode ? 'Sign Up' : 'Login')}
      </button>

      {error && <p style={{ color: '#dc3545', textAlign: 'center', marginTop: '10px' }}>{error}</p>}

      <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
        {isSignupMode ? 'Already have an account?' : "Don't have an account?"}
        <button 
          onClick={toggleMode}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: '#007bff', 
            textDecoration: 'underline', 
            cursor: 'pointer',
            marginLeft: '5px'
          }}
        >
          {isSignupMode ? 'Sign In' : 'Sign Up'}
        </button>
      </p>
    </div>
  )
}

export default Login
