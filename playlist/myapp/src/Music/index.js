import {Component} from 'react'
import './index.css'

class Music extends Component {
  constructor(props) {
    super(props)
    this.state = {
      input: '',
      list: props.initialTracksList, // fixed props destructuring issue
    }
  }

  str = event => {
    this.setState({
      input: event.target.value,
    })
  }

  del = id => {
    this.setState(prevState => ({
      list: prevState.list.filter(j => j.id !== id),
    }))
  }

  render() {
    // first i tried const {initialTracksList} = this.props, it works but to store in state, this format is written
    const {input, list} = this.state
    const filterli = list.filter(i =>
      i.name.toLowerCase().includes(input.toLowerCase()),
    )
    const len = filterli.length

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

          {len !== 0 ? (
            filterli.map(i => (
              <ul>
                <li className="playlistcont" key={i.id}>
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
                      onClick={() => this.del(i.id)}
                      data-testid="delete"
                    >
                      delete
                    </button>
                  </div>
                </li>
              </ul>
            ))
          ) : (
            <div className="null">
              <p>No Songs Found View</p>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default Music
