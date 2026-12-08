
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { toast } from 'react-toastify'
import api from '../services/api'
import '../Auth.css'

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required')
})

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (values) => {
    setLoading(true)

    try {
      await api.post('/auth/forgot-password', values)

      toast.success('If the account exists, a reset link will be sent.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Forgot Password?</h2>

        <p className="auth-subtitle">
          Enter your registered email to receive a password reset link.
        </p>

        <Formik
          initialValues={{ email: '' }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form>
            <div className="form-group">
              <label>Email Address</label>
              <Field
                name="email"
                type="email"
                placeholder="Enter your email"
              />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </Form>
        </Formik>

        <p className="auth-link">
          Remember your password? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default ForgotPassword
