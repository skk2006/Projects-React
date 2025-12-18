import {Component} from 'react'
import './index.css'

class PassManager extends Component {
  state = {
    website: '',
    user: '',
    password: '',
    search: '',
    list: [],
    pic: true,
    showpass: false,
  }

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  changeuser = event => {
    this.setState({
      user: event.target.value,
    })
  }

  changepassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  del = id => {
    this.setState(j => ({
      list: j.list.filter(i => i.id !== id),
    }))
  }

  s = event => {
    this.setState({
      search: event.target.value,
    })
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {website, user, password} = this.state
    const obj = {
      id: new Date().getTime(),
      website,
      user,
      password,
    }
    this.setState(i => ({
      list: [...i.list, obj],
      website: '',
      user: '',
      password: '',
      pic: false,
    }))
  }

  toggleshowpass = () => {
    this.setState(i => ({
      showpass: !i.showpass,
    }))
  }

  render() {
    const {website, user, password, list, search, pic, showpass} = this.state
    const filterlist = list.filter(i =>
      i.website.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <div className="cont">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          className="logo"
          alt="app logo"
        />
        <div className="cardcont">
          <div className="card">
            <div className="cardin">
              <div className="formcont">
                <h1>Add New Passwords</h1>
                <form className="form" onSubmit={this.onSubmitForm}>
                  <div className="inputpic">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                      alt="website"
                      className="icon"
                    />
                    <input
                      type="text"
                      placeholder="Enter Website"
                      value={website}
                      onChange={this.onChangeWebsite}
                      className="inp"
                    />
                  </div>
                  <br />
                  <div className="inputpic">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                      alt="username"
                      className="icon"
                    />
                    <input
                      type="text"
                      placeholder="Enter Username"
                      value={user}
                      onChange={this.changeuser}
                      className="inp"
                    />
                  </div>
                  <br />
                  <div className="inputpic">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                      alt="password"
                      className="icon"
                    />
                    <input
                      type="password"
                      placeholder="Enter Password"
                      value={password}
                      onChange={this.changepassword}
                      className="inp"
                    />
                  </div>
                  <br />
                  <button type="submit" className="butt">
                    Add
                  </button>
                </form>
              </div>
            </div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
              alt="password manager"
              className="passpic"
            />
          </div>
        </div>
        <div className="card1">
          <div className="header">
            <h1 className="yourpass">Your Passwords {filterlist.length}</h1>
            <div className="boxcont">
              <div className="searchcont">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                  className="icon"
                />
                <input
                  type="search"
                  onChange={this.s}
                  className="inp"
                  placeholder="Search"
                />
              </div>
              <div className="inpcont">
                <input
                  type="checkbox"
                  className="cbox"
                  id="checkboxid"
                  onChange={this.toggleshowpass}
                />
                <label htmlFor="checkboxid">Show Password</label>
              </div>
            </div>
          </div>
          <hr className="hr" />
          <div className="tcard">
            <ul className="ul">
              {filterlist.map(i => (
                <li className="li">
                  <h1 className="initial">
                    {i.user.substring(0, 1).toUpperCase()}
                  </h1>
                  <div className="litext">
                    <p>{i.website}</p>
                    <p>{i.user}</p>
                    <p>
                      {showpass ? i.password : '*'.repeat(i.password.length)}
                    </p>
                  </div>
                  <button
                    className="delbutton"
                    onClick={() => this.del(i.id)}
                    type="button"
                    testid="delete"
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                      alt="delete"
                      className="delicon"
                    />
                  </button>
                </li>
              ))}
            </ul>
            {pic && (
              <div className="nopasscont">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                  className="nopass"
                />
                <h1>No Passwords</h1>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default PassManager
