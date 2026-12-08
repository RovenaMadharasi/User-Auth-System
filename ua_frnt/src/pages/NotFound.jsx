
import { Link } from 'react-router-dom'
import '../Auth.css'


const NotFound = () => {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
