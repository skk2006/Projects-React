import {Component} from 'react'
import './index.css'
import DestinationItem from '../DestinationItem'

class DestinationSearch extends Component {
  state = {
    searchInput: '',
  }

  inputfunc = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {searchInput} = this.state
    const {destinationsList} = this.props
    const serachlist = destinationsList.filter(i =>
      i.name.toLowerCase().includes(searchInput.toLowerCase()),
    )
    return (
      <div className="cont">
        <h1 className="h">Destination Search</h1>
        <div className="inpcont">
          <input
            type="search"
            placeholder="search"
            value={searchInput}
            onChange={this.inputfunc}
            data-testid="searchInput"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            alt="search icon"
            className="s-pic"
          />
        </div>

        <ul className="ul">
          {serachlist.map(i => (
            <DestinationItem key={i.id} details={i} />
          ))}
        </ul>
      </div>
    )
  }
}
export default DestinationSearch
