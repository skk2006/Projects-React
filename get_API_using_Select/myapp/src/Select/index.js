import {Component} from 'react'
import Header from '../Header'
import './index.css'

class Select extends Component {
  state = {
    catg: 'ALL',
    list: [],
  }

  componentDidMount() {
    this.getdata()
  }

  getdata = async () => {
    const {catg} = this.state
    const resp = await fetch(
      `https://apis.ccbp.in/ps/projects?category=${catg}`,
    )
    const data = await resp.json()
    this.setState({
      list: data.projects,
    })
  }

  change = event => {
    this.setState(
      {
        catg: event.target.value,
      },
      this.getdata,
    )
  }

  render() {
    const {categoriesList} = this.props
    const {list} = this.state
    return (
      <div className="cont">
        <Header />
        <select onChange={this.change}>
          {categoriesList.map(i => (
            <option key={i.id} value={i.id}>
              {i.displayText}
            </option>
          ))}
        </select>
        <div className="pj">
          {list.map(i => (
            <div className="card">
              <img src={i.image_url} className="img" alt={i.name} />
              <p>{i.name}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }
}
export default Select
