
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { toast } from 'react-toastify'
import api from '../services/api'
import '../Auth.css'


const validationSchema = Yup.object({
  password: Yup.string()
    .min(6, 'Minimum 6 characters required')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm your password')
})

const ResetPassword = () => {
  const { token } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (values) => {
    setLoading(true)

    try {
      const { confirmPassword, ...data } = values

      await api.post(`/auth/reset-password/${token}`, data)

      toast.success('Password reset successful!')
      navigate('/login')
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Password reset failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Reset Password</h2>

        <p className="auth-subtitle">
          Enter and confirm your new password.
        </p>

        <Formik
          initialValues={{
            password: '',
            confirmPassword: ''
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form>
            <div className="form-group">
              <label>New Password</label>
              <Field
                name="password"
                type="password"
                placeholder="Enter new password"
              />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <Field
                name="confirmPassword"
                type="password"
                placeholder="Confirm new password"
              />
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="error"
              />
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Updating...' : 'Reset Password'}
            </button>
          </Form>
        </Formik>

        <p className="auth-link">
          <Link to="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  )
}

export default ResetPassword
