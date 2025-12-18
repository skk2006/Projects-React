import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const Trending = () => {
  const [li, setli] = useState([])

  useEffect(() => {
    const getdata = async () => {
      const jwt = Cookies.get('jwt_token')
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      }
      const resp = await fetch('https://apis.ccbp.in/videos/trending', options)
      const data = await resp.json()
      setli(data.videos)
    }
    getdata()
  }, [])
  return (
    <div className="trendcont">
      <Header />
      <div className="trendmini">
        <Sidebar />
        <div className="trendbody">
          <h1>Trending</h1>
          <div className="licont">
            {li.map(i => (
              <div className="tcardcont">
                <Link to={`/details/${i.id}`}>
                  <img src={i.thumbnail_url} alt={i.title} className="tcard" />
                </Link>
                <div className="t-text">
                  <h4 className="h4">{i.title}</h4>
                  <p>{i.channel.name}</p>
                  <div className="tsub">
                    <p>{i.view_count} views </p>
                    <p>{i.published_at}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export default Trending
