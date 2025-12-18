import {Component} from 'react'
import Header from '../Header'
import './index.css'

class Home extends Component {
  render() {
    return (
      <div className="cont">
        <Header />
        <div className="card">
          <div className="text">
            <h1 className="h">Clothes That Get YOU Noticed</h1>
            <p className="para">
              Fashion is a widely accepted style of dress, behavior, or
              presentation, serving as a global cultural and social phenomenon
              that reflects societal changes and personal identity
            </p>
            <button type="button" className="blue">
              Show Now
            </button>
          </div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
            className="pic"
            alt="clothes that get you noticed"
          />
        </div>
      </div>
    )
  }
}
export default Home
