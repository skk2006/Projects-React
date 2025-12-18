import {Component} from 'react'
import './index.css'

class Task extends Component {
  state = {
    input: '',
    selectedtag: '',
    list: [],
    fil: [],
  }

  change = event => {
    this.setState({input: event.target.value})
  }

  tag = event => {
    this.setState({selectedtag: event.target.value})
  }

  click = () => {
    const {input, selectedtag} = this.state
    // if (input.trim() === '' || selectedtag === '') return

    const mytask = {
      id: Date.now(),
      displayText: input,
      optionId: selectedtag,
    }

    this.setState(prev => ({
      list: [...prev.list, mytask],
      fil: [...prev.fil, mytask],
      input: '',
      selectedtag: '',
    }))
  }

  sort = optionId => {
    this.setState(i => ({
      fil: i.list.filter(j => j.optionId === optionId),
    }))
  }

  render() {
    const {tagsList} = this.props
    const {input, selectedtag, list, fil} = this.state

    return (
      <div className="cont">
        <div className="left">
          <h1 className="h">Create a task!</h1>
          <label className="label" htmlFor="task">
            Task
          </label>
          <input
            value={input}
            id="task"
            onChange={this.change}
            className="inp"
            placeholder="Enter the task here"
          />
          <p>Tags</p>
          <select className="sel" value={selectedtag} onChange={this.tag}>
            <option value="" disabled>
              Select Tag
            </option>
            {tagsList.map(i => (
              <option key={i.optionId} className="opt" value={i.optionId}>
                {i.displayText}
              </option>
            ))}
          </select>
          <br />
          <button type="button" className="butt" onClick={this.click}>
            Add Task
          </button>
        </div>

        <div className="right">
          <h1>Tags</h1>
          <ul className="ul">
            {tagsList.map(i => (
              <button
                type="button"
                onClick={() => this.sort(i.optionId)}
                key={i.optionId}
                className="card"
              >
                {i.displayText}
              </button>
            ))}
          </ul>

          <h1>Tasks</h1>
          <ul className="licard">
            {list.length !== 0 ? (
              fil.map(i => (
                <li key={i.id} className="li">
                  <p className="p">{i.displayText}</p>
                  <span className="tag">{i.optionId}</span>
                </li>
              ))
            ) : (
              <p>No Tasks Added Yet</p>
            )}
          </ul>
        </div>
      </div>
    )
  }
}

export default Task
