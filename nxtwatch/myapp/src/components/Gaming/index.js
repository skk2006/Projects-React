import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const Gaming = () => {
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
      const resp = await fetch('https://apis.ccbp.in/videos/gaming', options)
      const data = await resp.json()
      setli(data.videos)
    }
    getdata()
  }, [])

  return (
    <div className="gamecont">
      <Header />
      <div className="gamemini">
        <Sidebar />
        <div className="gcont">
          <div className="ghead">
            <h1>Gaming</h1>
          </div>
          <div className="glicont">
            {li.map(i => (
              <div className="gcardcont">
                <Link to={`/details/${i.id}`}>
                  <img src={i.thumbnail_url} alt={i.title} className="gcard" />
                </Link>
                <h8>{i.title}</h8>
                <p>{i.view_count} Watching Worldwide</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export default Gaming
