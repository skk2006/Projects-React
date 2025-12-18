import {Component} from 'react'
// import Loader from 'react-loader-spinner'
import './index.css'

class Tour extends Component {
  constructor(props) {
    super(props)
    this.state = {
      list: [],
      isLoading: true,
    }
  }

  componentDidMount() {
    this.get()
  }

  get = async () => {
    const resp = await fetch('https://apis.ccbp.in/tg/packages')
    const data = await resp.json()
    this.setState({
      list: data.packages,
      isLoading: false,
    })
  }

  render() {
    const {list, isLoading} = this.state

    return (
      <div className="cont">
        <h1>Travel Guide</h1>

        {isLoading ? (
          <div data-testid="loader" className="loader">
            <h1>HI</h1>
          </div>
        ) : (
          <div className="cardcont">
            <ul className="ul">
              {list.map(i => (
                <li key={i.id}>
                  <div className="incard">
                    <img src={i.image_url} alt={i.name} className="pic" />
                    <h1>{i.name}</h1>
                    <p>{i.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default Tour
