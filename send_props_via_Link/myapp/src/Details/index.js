import {useLocation} from 'react-router-dom'
import {useState, useEffect} from 'react'
import Header from '../Header'
import './index.css'

const Details = () => {
  const loc = useLocation()
  const {id} = loc.state || {}
  const [det, setdet] = useState({})

  useEffect(() => {
    const fetchdata = async () => {
      const resp = await fetch(`https://apis.ccbp.in/te/courses/${id}`)
      const data = await resp.json()
      setdet(data.course_details)
    }
    if (id) fetchdata()
  }, [id]) // include id in dependency array

  return (
    <div className="container">
      <Header />
      {det ? (
        <div className="cont">
          <img src={det.image_url} alt={det.name} className="pic" />
          <div className="text">
            <h1>{det.name}</h1>
            <p>{det.description}</p>
          </div>
        </div>
      ) : (
        <h2>Loading...</h2>
      )}
    </div>
  )
}
export default Details
