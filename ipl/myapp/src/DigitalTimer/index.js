import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    min: 25,
    sec: 0,
    start: true,
  }

  toggle = () => {
    const {start} = this.state
    if (start) {
      this.interval = setInterval(this.tick, 1000)
    } else {
      clearInterval(this.interval)
    }

    this.setState({
      start: !start,
    })
  }

  tick = () => {
    const {min, sec} = this.state
    if (sec === 0) {
      if (min === 0) {
        clearInterval(this.interval)
      } else {
        this.setState({
          min: min - 1,
          sec: 59,
        })
      }
    } else {
      this.setState({
        sec: sec - 1,
      })
    }
  }

  reset = () => {
    this.setState({
      min: 25,
      sec: 0,
    })
  }

  render() {
    const {min, sec, start} = this.state
    return (
      <div className="cont">
        <h1>Digital Timer</h1>
        <div className="mini">
          <div className="piccont">
            <div className="card">
              <p>
                {min}:{sec}
              </p>
            </div>
          </div>
          <div className="buttoncont">
            <div className="pausecont">
              {start === true ? (
                <>
                  <button
                    className="pausebutton"
                    type="button"
                    onClick={this.toggle}
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/play-icon-img.png"
                      className="icon"
                      alt="play icon"
                    />
                  </button>
                  <p>START</p>
                </>
              ) : (
                <>
                  <button
                    className="pausebutton"
                    type="button"
                    onClick={this.toggle}
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/pause-icon-img.png"
                      className="icon"
                      alt="pause icon"
                    />
                  </button>
                  <p>PLAY</p>
                </>
              )}
            </div>
            <div className="resetcont">
              <button
                className="pausebutton"
                onClick={this.reset}
                type="button"
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  className="icon"
                  alt="reset icon"
                />
              </button>
              <p>RESET</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
