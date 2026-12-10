
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import Loader from '../components/Loader'

import '../Profile.css'

const Profile = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(user)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile')

        setProfile(response.data.user || response.data)
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to fetch profile'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">
          {profile?.name?.charAt(0).toUpperCase() || 'U'}
        </div>

        <h2>My Profile</h2>

        <div className="profile-details">
          <p>
            <strong>Name:</strong> {profile?.name || 'Not available'}
          </p>

          <p>
            <strong>Email:</strong> {profile?.email || 'Not available'}
          </p>

          <p>
            <strong>Role:</strong> {profile?.role || 'user'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
