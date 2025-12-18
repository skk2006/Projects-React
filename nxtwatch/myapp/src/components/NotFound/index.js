import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const NotFound = () => (
  <div className="notcont">
    <Header />
    <div className="cont">
      <Sidebar />
      <div className="nright">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          className="not"
          alt="no videos"
        />
        <div className="ntext">
          <h1>Oops! Something Went Wrong</h1>
          <p>We are having some trouble</p>
          <button type="button">Retry</button>
        </div>
      </div>
    </div>
  </div>
)
export default NotFound
