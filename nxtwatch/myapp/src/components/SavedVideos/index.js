import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const SavedVideos = props => {
  const jwtToken = Cookies.get('jwt_token')

  // 🔐 Auth protection (MANDATORY)
  if (jwtToken === undefined) {
    props.history.replace('/login')
    return null
  }

  // ✅ Read saved videos from localStorage
  const savedVideos = JSON.parse(localStorage.getItem('savedVideos')) || []

  return (
    <div className="saved-videos-page">
      <Header />

      <div className="saved-videos-container">
        <Sidebar />

        <div className="saved-videos-content">
          {/* 🔴 EMPTY STATE (MANDATORY TESTS) */}
          {savedVideos.length === 0 ? (
            <div className="saved-videos-empty">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                alt="no saved videos"
              />
              <h1>No saved videos found</h1>
              <p>Save your videos by clicking a button</p>
            </div>
          ) : (
            <>
              {/* 🔴 BANNER HEADING */}
              <h1>Saved Videos</h1>

              {/* 🔴 REQUIRED UL */}
              <ul>
                {savedVideos.map(video => (
                  <li key={video.id}>
                    <Link to={`/videos/${video.id}`}>
                      <img src={video.thumbnail_url} alt="video thumbnail" />
                      <p>{video.title}</p>
                      <p>{video.channel.name}</p>
                      <p>{video.view_count}</p>
                      <p>{video.published_at}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SavedVideos
