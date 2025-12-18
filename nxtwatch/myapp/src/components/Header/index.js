import {useHistory, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = () => {
  const history = useHistory()

  const logout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div className="headercont">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
          alt="website logo"
          className="logo-pic"
        />
      </Link>

      <div className="others">
        <button type="button" data-testid="theme" className="theme">
          <p>theme</p>
        </button>

        <button type="button" className="profilebutt">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            alt="profile"
            className="profile"
          />
        </button>

        <button type="button" onClick={logout} className="logoutbutt">
          Logout
        </button>
      </div>
    </div>
  )
}

export default Header
