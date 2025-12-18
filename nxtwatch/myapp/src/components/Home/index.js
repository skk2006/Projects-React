import { Component } from 'react'
import { FiSearch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import Sidebar from '../Sidebar'
import Header from '../Header'
import './index.css'

class Home extends Component {
  state = {
    imgshow: true,
    search: '',
    list: [],
    loading: true,
  }

  componentDidMount() {
    this.getdata()
  }

  getdata = async () => {
    const { search } = this.state
    const jwt = Cookies.get('jwt_token')

    this.setState({ loading: true })

    try {
      const resp = await fetch(
        `https://apis.ccbp.in/videos/all?search=${search}`,
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      )
      const data = await resp.json()

      this.setState({
        list: data.videos || [],
        loading: false,
      })
    } catch (error) {
      console.error('Error fetching videos:', error)
      this.setState({ list: [], loading: false })
    }
  }

  closeBanner = () => {
    this.setState({ imgshow: false })
  }

  handleChange = event => {
    this.setState({ search: event.target.value })
  }

  searchVideos = () => {
    this.getdata()
  }

  handleKeyDown = event => {
    if (event.key === 'Enter') {
      this.searchVideos()
    }
  }

  render() {
    const { imgshow, search, list, loading } = this.state

    return (
      <div className="homecont">
        <div className="home">
          <Header />

          <div className="cont">
            <Sidebar />

            <div className="rightcont">
              {imgshow && (
                <div
                  data-testid="banner"
                  className="imgcont"
                  style={{
                    backgroundImage:
                      "url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png')",
                  }}
                >
                  <div className="crosscont">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                      alt="nxt watch logo"
                      className="topimg"
                    />
                    <button
                      type="button"
                      className="cross"
                      data-testid="close"
                      onClick={this.closeBanner}
                    >
                      x
                    </button>
                  </div>

                  <p>Buy Nxt Watch Premium prepaid plans with UPI</p>
                  <button type="button" className="getnowbutt">
                    GET IT NOW
                  </button>
                </div>
              )}

              {/* Nav items list (empty if not needed) */}
              <ul className="navItemsList" />

              {/* Search input */}
              <div className="searchcont">
                <input
                  type="search"
                  value={search}
                  onChange={this.handleChange}
                  onKeyDown={this.handleKeyDown}
                  placeholder="Search"
                  className="inp"
                />
                <button
                  type="button"
                  data-testid="searchButton"
                  onClick={this.searchVideos}
                >
                  <FiSearch />
                </button>
              </div>

              {/* Loader */}
              {loading && <div data-testid="loader">Loading...</div>}

              {/* No results */}
              {!loading && list.length === 0 && (
                <div className="no-videos">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                    alt="no videos"
                  />
                  <h1>No Search results found</h1>
                </div>
              )}

              {/* Video list */}
              <ul className="listcont">
                {!loading &&
                  list.map(video => (
                    <li key={video.id} className="card">
                      <Link to={`/details/${video.id}`}>
                        <img
                          src={video.thumbnail_url}
                          alt="video thumbnail"
                          className="cardimg"
                        />
                      </Link>

                      <div className="content">
                        <img
                          src={video.channel?.profile_image_url}
                          alt="channel logo"
                          className="cardlogo"
                        />
                        <div className="textcont">
                          <p>{video.title}</p>
                        </div>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Home
