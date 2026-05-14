import { useState, FormEvent, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { studentService } from '../services/studentService'
import './KYCPage.css'

interface KYCFormData {
  studentName: string
  dateOfBirth: string
  gender: string
  nationality: string
  address: string
  city: string
  state: string
  zipCode: string
  guardianName: string
  guardianRelation: string
  guardianEmail: string
  guardianPhone: string
  emergencyContact: string
  emergencyPhone: string
  medicalConditions: string
  previousSchool: string
  gradeLevel: string
  islamicKnowledge: string
  quranMemorization: string
}

const KYCPage = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [formData, setFormData] = useState<KYCFormData>({
    studentName: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    guardianName: '',
    guardianRelation: '',
    guardianEmail: '',
    guardianPhone: '',
    emergencyContact: '',
    emergencyPhone: '',
    medicalConditions: '',
    previousSchool: '',
    gradeLevel: '',
    islamicKnowledge: '',
    quranMemorization: ''
  })

  const totalSteps = 3

  useEffect(() => {
    const checkAuth = async () => {
      const { user } = await authService.getCurrentUser()
      if (!user) {
        navigate('/login')
      } else {
        setUserId(user.id)
      }
    }
    checkAuth()
  }, [navigate])

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!userId) {
      alert('User not authenticated. Please login again.')
      navigate('/login')
      return
    }

    setLoading(true)

    const profileData = {
      user_id: userId,
      student_name: formData.studentName,
      date_of_birth: formData.dateOfBirth,
      gender: formData.gender,
      nationality: formData.nationality,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip_code: formData.zipCode,
      guardian_name: formData.guardianName,
      guardian_relation: formData.guardianRelation,
      guardian_email: formData.guardianEmail,
      guardian_phone: formData.guardianPhone,
      emergency_contact: formData.emergencyContact,
      emergency_phone: formData.emergencyPhone,
      medical_conditions: formData.medicalConditions || null,
      previous_school: formData.previousSchool || null,
      grade_level: formData.gradeLevel,
      islamic_knowledge: formData.islamicKnowledge,
      quran_memorization: formData.quranMemorization
    }

    const { data, error } = await studentService.createStudentProfile(profileData)

    setLoading(false)

    if (error) {
      console.error('KYC submission error:', error)
      alert('Failed to submit application. Please try again.')
      return
    }

    if (data) {
      alert('Application submitted successfully! Your profile is pending approval.')
      navigate('/login')
    }
  }

  return (
    <div className="kyc-page">
      <div className="kyc-header">
        <div className="container">
          <div className="kyc-logo">
            <svg viewBox="0 0 100 100" width="40" height="40">
              <path d="M50 10 L90 90 L10 90 Z" fill="var(--secondary)" />
              <circle cx="50" cy="45" r="8" fill="var(--primary)" />
            </svg>
          </div>
          <h1>Student Registration</h1>
          <p>Complete your profile to join Arris Schools</p>
        </div>
      </div>

      <div className="kyc-progress">
        <div className="container">
          <div className="progress-steps">
            {[1, 2, 3].map((step) => (
              <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''}`}>
                <div className="step-circle">{step}</div>
                <span className="step-label">
                  {step === 1 && 'Personal Info'}
                  {step === 2 && 'Guardian Details'}
                  {step === 3 && 'Academic Info'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="kyc-content">
        <div className="container">
          <div className="kyc-card">
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <div className="form-step">
                  <h2 className="step-title">Personal Information</h2>
                  
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter student's full name"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Date of Birth</label>
                      <input
                        type="date"
                        className="form-input"
                        value={formData.dateOfBirth}
                        onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Gender</label>
                      <select
                        className="form-input"
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Nationality</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter nationality"
                      value={formData.nationality}
                      onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Street address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="State"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Zip Code</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Zip"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step">
                  <h2 className="step-title">Guardian Information</h2>
                  
                  <div className="form-group">
                    <label className="form-label">Guardian Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter guardian's full name"
                      value={formData.guardianName}
                      onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Relationship to Student</label>
                    <select
                      className="form-input"
                      value={formData.guardianRelation}
                      onChange={(e) => setFormData({ ...formData, guardianRelation: e.target.value })}
                      required
                    >
                      <option value="">Select relationship</option>
                      <option value="father">Father</option>
                      <option value="mother">Mother</option>
                      <option value="guardian">Legal Guardian</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Guardian Email</label>
                      <input
                        type="email"
                        className="form-input"
                        placeholder="guardian@email.com"
                        value={formData.guardianEmail}
                        onChange={(e) => setFormData({ ...formData, guardianEmail: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Guardian Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={formData.guardianPhone}
                        onChange={(e) => setFormData({ ...formData, guardianPhone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Emergency Contact Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Emergency contact name"
                        value={formData.emergencyContact}
                        onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Emergency Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={formData.emergencyPhone}
                        onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Medical Conditions (if any)</label>
                    <textarea
                      className="form-input"
                      rows={3}
                      placeholder="List any medical conditions, allergies, or special needs"
                      value={formData.medicalConditions}
                      onChange={(e) => setFormData({ ...formData, medicalConditions: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step">
                  <h2 className="step-title">Academic Information</h2>
                  
                  <div className="form-group">
                    <label className="form-label">Previous School (if applicable)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Name of previous school"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Grade Level Applying For</label>
                    <select
                      className="form-input"
                      value={formData.gradeLevel}
                      onChange={(e) => setFormData({ ...formData, gradeLevel: e.target.value })}
                      required
                    >
                      <option value="">Select grade level</option>
                      <option value="kindergarten">Kindergarten</option>
                      <option value="grade1">Grade 1</option>
                      <option value="grade2">Grade 2</option>
                      <option value="grade3">Grade 3</option>
                      <option value="grade4">Grade 4</option>
                      <option value="grade5">Grade 5</option>
                      <option value="grade6">Grade 6</option>
                      <option value="grade7">Grade 7</option>
                      <option value="grade8">Grade 8</option>
                      <option value="grade9">Grade 9</option>
                      <option value="grade10">Grade 10</option>
                      <option value="grade11">Grade 11</option>
                      <option value="grade12">Grade 12</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Islamic Knowledge Level</label>
                    <select
                      className="form-input"
                      value={formData.islamicKnowledge}
                      onChange={(e) => setFormData({ ...formData, islamicKnowledge: e.target.value })}
                      required
                    >
                      <option value="">Select level</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Quran Memorization Status</label>
                    <select
                      className="form-input"
                      value={formData.quranMemorization}
                      onChange={(e) => setFormData({ ...formData, quranMemorization: e.target.value })}
                      required
                    >
                      <option value="">Select status</option>
                      <option value="none">Not started</option>
                      <option value="juz1-5">1-5 Juz</option>
                      <option value="juz6-15">6-15 Juz</option>
                      <option value="juz16-25">16-25 Juz</option>
                      <option value="hafiz">Hafiz (Complete)</option>
                    </select>
                  </div>

                  <div className="info-box">
                    <p>By submitting this form, you confirm that all information provided is accurate and complete.</p>
                  </div>
                </div>
              )}

              <div className="form-actions">
                {currentStep > 1 && (
                  <button type="button" className="btn btn-secondary" onClick={handlePrevious}>
                    Previous
                  </button>
                )}
                
                {currentStep < totalSteps ? (
                  <button type="button" className="btn btn-primary" onClick={handleNext}>
                    Next Step
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Application'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KYCPage
