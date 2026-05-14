import { useState, FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authService } from '../services/authService'
import './SignUpPage.css'

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
  agreeToTerms: boolean
}

interface FormErrors {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  password?: string
  confirmPassword?: string
  agreeToTerms?: string
}

const SignUpPage = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const validateForm = () => {
    const newErrors: FormErrors = {}
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Phone number is invalid'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setLoading(true)
      setErrors({})
      setSuccessMessage('')
      
      const { data, error } = await authService.signUp(
        formData.email,
        formData.password,
        formData.firstName,
        formData.lastName,
        formData.phone
      )

      setLoading(false)

      if (error) {
        const errorMessage = (error as any).message || 'Sign up failed. Please try again.'
        
        // Check for specific error types
        if (errorMessage.includes('already registered') || errorMessage.includes('already exists')) {
          setErrors({ email: 'This email is already registered. Please sign in instead.' })
        } else if (errorMessage.includes('Invalid email')) {
          setErrors({ email: 'Please enter a valid email address.' })
        } else if (errorMessage.includes('Password')) {
          setErrors({ password: errorMessage })
        } else {
          setErrors({ email: errorMessage })
        }
        console.error('Sign up error:', error)
        return
      }

      if (data) {
        setSuccessMessage('Account created successfully! Redirecting to KYC...')
        setTimeout(() => {
          navigate('/kyc')
        }, 2000)
      }
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-left">
        <div className="signup-left-content">
          <div className="signup-logo">
            <svg viewBox="0 0 100 100" width="40" height="40">
              <path d="M50 10 L90 90 L10 90 Z" fill="var(--secondary)" />
              <circle cx="50" cy="45" r="8" fill="var(--primary)" />
            </svg>
          </div>
          <h1>Join Arris Schools</h1>
          <p>Begin your journey with us and experience excellence in Islamic education.</p>
          
          <ul className="signup-features">
            <li>Comprehensive Islamic curriculum</li>
            <li>Qualified and experienced educators</li>
            <li>Modern learning facilities</li>
            <li>Character development programs</li>
            <li>Community engagement activities</li>
          </ul>
        </div>
      </div>
      
      <div className="signup-right">
        <div className="signup-form-container">
          <div className="signup-form-header">
            <h2>Create Account</h2>
            <p>Fill in your details to get started</p>
          </div>
          
          <form className="signup-form" onSubmit={handleSubmit}>
            {successMessage && (
              <div className="success-message-box">
                {successMessage}
              </div>
            )}
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
                {errors.firstName && <p className="error-message">{errors.firstName}</p>}
              </div>
              
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
                {errors.lastName && <p className="error-message">{errors.lastName}</p>}
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <p className="error-message">{errors.email}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              {errors.phone && <p className="error-message">{errors.phone}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <p className="error-message">{errors.password}</p>}
            </div>
            
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              />
              {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
            </div>
            
            <div className="terms-checkbox">
              <input
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
              />
              <span>
                I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
              </span>
            </div>
            {errors.agreeToTerms && <p className="error-message">{errors.agreeToTerms}</p>}
            
            <button type="submit" className="btn btn-primary signup-btn" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
            
            <p className="signin-link">
              Already have an account?
              <Link to="/login">Sign In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage
