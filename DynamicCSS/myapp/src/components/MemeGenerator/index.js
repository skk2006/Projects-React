import {Component} from 'react'
import './index.css'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]
// Write your code here
class MemeGenerator extends Component {
  state = {
    imgurl: '',
    top: '',
    bottom: '',
    size: '',
    show: false,
  }

  getimg = event => {
    this.setState({
      imgurl: event.target.value,
    })
  }

  gettop = event => {
    this.setState({
      top: event.target.value,
    })
  }

  getbott = event => {
    this.setState({
      bottom: event.target.value,
    })
  }

  sel = event => {
    this.setState({
      size: event.target.value,
    })
  }

  getdata = () => {
    const {top, bottom, size, imgurl} = this.state
    const bgstyle = {
      backgroundImage: `url(${imgurl})`,
      backgroundSize: 'cover',
      padding: '5px',
      height: '250px',
      width: '300px',
      fontSize: `${size}px`,
      color: 'white',
    }
    return (
      <div className="mycont" style={bgstyle}>
        <p>{top}</p>
        <p>{bottom}</p>
      </div>
    )
  }

  meme = () => {
    this.setState({
      show: true,
    })
  }

  render() {
    const {show} = this.state
    return (
      <div className="memecont">
        <div className="left">
          <h1>Meme Generator</h1>
          <label htmlFor="imgid" className="l">
            Image URL
          </label>
          <input
            type="text"
            id="imgid"
            className="inp"
            onChange={this.getimg}
          />
          <label htmlFor="topid" className="l">
            Top Text
          </label>
          <input
            type="text"
            id="topid"
            className="inp"
            onChange={this.gettop}
          />
          <label htmlFor="bottomid" className="l">
            Bottom Text
          </label>
          <input
            type="text"
            id="bottomid"
            className="inp"
            onChange={this.getbott}
          />
          <select onChange={this.sel}>
            {fontSizesOptionsList.map(i => (
              <option key={i.optionId} value={i.displayText}>
                {i.displayText}
              </option>
            ))}
          </select>
          <button type="button" className="butt" onClick={this.meme}>
            Generate
          </button>
        </div>
        <div className="right">{show && this.getdata()}</div>
      </div>
    )
  }
}
export default MemeGenerator
