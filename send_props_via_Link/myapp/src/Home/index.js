import {Component} from 'react'
import './index.css'
import {Link} from 'react-router-dom'
import Header from '../Header'

class Home extends Component {
  state = {
    list: [],
  }

  componentDidMount() {
    this.getdata()
  }

  getdata = async () => {
    const resp = await fetch('https://apis.ccbp.in/te/courses')
    const data = await resp.json()
    this.setState({
      list: data.courses,
    })
  }

  render() {
    const {list} = this.state
    return (
      <div className="Cont">
        <Header />
        <h1>Courses</h1>
        <div className="cardcont">
          {list.map(i => (
            <div className="card">
              <img src={i.logo_url} className="logo" alt={i.name} />
              <Link to={{pathname: '/details', state: {id: i.id}}}>
                <p>{i.name}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    )
  }
}
export default Home

/* in v6 -------------->>>>>>>>>>>>  remember this 
<Link to="/details" state={{ id: i.id }}>
  <p>{i.name}</p>
</Link>
*/
