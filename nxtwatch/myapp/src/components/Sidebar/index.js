import {AiFillHome, AiOutlineFire} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'
import {Link} from 'react-router-dom'
import './index.css'

const Sidebar = () => (
  <div className="leftcont">
    <div className="subleft">
      <div className="sub">
        <AiFillHome size={24} />
        <Link to="/" style={{textDecoration: 'none', color: 'white'}}>
          <p>Home</p>
        </Link>
      </div>
      <div className="sub">
        <AiOutlineFire size={24} />
        <Link to="/trending" style={{textDecoration: 'none', color: 'white'}}>
          <p>Trending</p>
        </Link>
      </div>
      <div className="sub">
        <SiYoutubegaming size={24} />
        <Link to="/gaming" style={{textDecoration: 'none', color: 'white'}}>
          <p>Gaming</p>
        </Link>
      </div>
      <div className="sub">
        <MdPlaylistAdd size={24} />
        <Link
          to="/savedvideos"
          style={{textDecoration: 'none', color: 'white'}}
        >
          <p>Saved videos</p>
        </Link>
      </div>
    </div>
    <div className="bottom">
      <p>CONTACT US</p>
      <div className="appscont">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
          className="app"
          alt="facebook logo"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
          className="app"
          alt="twitter logo"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
          className="app"
          alt="linked in logo"
        />
      </div>
      <p>Enjoy! Now to see your channels and recommendations!</p>
    </div>
  </div>
)

export default Sidebar
