// Write your JS code here
import {Link} from 'react-router-dom'

const Header = () => (
  <div className="header">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
      alt="website logo"
      className="logo"
    />
    <ul className="ul">
      <Link to="/home">Home</Link>
      <button type="button">
        <Link to="/">Logout</Link>
      </button>
    </ul>
  </div>
)
export default Header
