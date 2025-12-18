import {Component} from 'react'
import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    error: '',
  }

  changeUser = event => {
    this.setState({
      username: event.target.value,
    })
  }

  changePass = event => {
    this.setState({
      password: event.target.value,
    })
  }

  onSubmitsuccess = () => {
    const {history} = this.props
    history.push('/home')
  }

  submit = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userdetails = {username, password}
    const option = {
      method: 'POST',
      body: JSON.stringify(userdetails),
    }
    const url = 'https://apis.ccbp.in/login'
    const resp = await fetch(url, option)
    // const data = await resp.json()
    if (resp.ok === true) {
      this.onSubmitsuccess()
    } else {
      this.setState({
        error: 'Invalid username or password',
      })
    }
  }

  render() {
    const {username, password, error} = this.state
    return (
      <div className="cont">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
          alt="website login"
          className="login"
        />
        <div className="mini">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            alt="website logo"
            className="logo"
          />
          <form onSubmit={this.submit}>
            <label htmlFor="user">Username</label>
            <br />
            <br />
            <input
              type="text"
              id="user"
              onChange={this.changeUser}
              value={username}
            />
            <br />
            <label htmlFor="pass">Password</label>
            <br />
            <br />
            <input
              type="password"
              id="pass"
              onChange={this.changePass}
              value={password}
            />
            <br />
            <br />
            <p>{error}</p>
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    )
  }
}
export default LoginForm
