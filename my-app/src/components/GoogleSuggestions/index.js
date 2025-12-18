import {Component} from 'react'
import './index.css'
import SuggestionItem from '../SuggestionItem'

class GoogleSuggestions extends Component {
  state = {
    input: '',
    showLi: false, // intially listd is hided
  }

  str = event => {
    this.setState({
      input: event.target.value,
      showLi: true, // show list while typing
    })
  }

  focus = () => {
    this.setState({showLi: true}) // show list when clicked
  }

  blur = () => {
    setTimeout(() => this.setState({showLi: false}), 10)
  }

  render() {
    const {input, showLi} = this.state
    const {suggestionsList} = this.props

    const searchlist = suggestionsList.filter(i =>
      i.suggestionsList.toLowerCase().includes(input.toLowerCase()),
    )

    return (
      <div className="container">
        <div className="cont">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
            alt="google logo"
            className="img"
          />
          <div className="min-cont">
            <img
              src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
              alt="search icon"
              className="icon"
            />
            <input
              type="search"
              onChange={this.str}
              className="input_cont"
              value={input}
              onFocus={this.focus}
              onBlur={this.blur}
            />
          </div>

          {showLi && (
            <ul className="ul">
              {searchlist.map(i => (
                <SuggestionItem key={i.id} details={i} />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions
