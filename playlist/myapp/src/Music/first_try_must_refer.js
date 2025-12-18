import {Component} from 'react'
import './index.css'
// only delete button wont work 
class Music extends Component {
  state = {
    input: '',
  }

  str = event => {
    this.setState({
      input: event.target.value,
    })
  }

  render() {
    const {input} = this.state
    const {initialTracksList} = this.props // remember this part !!!!
    const filterli = initialTracksList.filter(i =>
      i.name.toLowerCase().includes(input.toLowerCase()),
    )

    return (
      <div className="cont">
        <div className="minicont">
          <div className="musiccont">
            <h1>Ed Sheeran</h1>
            <p>Singer</p>
          </div>

          <div className="searchcont">
            <h1 className="s">Songs Playlist</h1>
            <input
              type="search"
              placeholder="Search"
              className="inp"
              onChange={this.str}
              value={input}
            />
          </div>

          {filterli.map(i => (
            <div className="playlistcont">
              <div className="piccont">
                <img src={i.imageUrl} alt={i.name} className="pic" />
                <div className="textcont">
                  <p>{i.name}</p>
                  <p>{i.genre}</p>
                </div>
              </div>
              <div className="delcont">
                <p>{i.duration}</p>
                <button
                  type="button"
                  className="delete"
                  onClick={this.del}
                  data-testid="delete"
                >
                  delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export default Music
