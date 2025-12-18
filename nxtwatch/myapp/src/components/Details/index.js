import {Component} from 'react'
import Cookies from 'js-cookie'
import {AiFillLike, AiFillDislike, AiFillSave} from 'react-icons/ai'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

class Details extends Component {
  state = {
    obj: {},
    like: false,
    dislike: false,
    save: false,
  }

  componentDidMount() {
    const {
      match: {
        params: {id},
      },
    } = this.props
    this.getdata(id)
  }

  getdata = async id => {
    const jwt = Cookies.get('jwt_token')
    const option = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    }
    const resp = await fetch(`https://apis.ccbp.in/videos/${id}`, option)
    const data = await resp.json()
    this.setState({
      obj: data.video_details,
    })
  }

  setlike = () => {
    this.setState(i => ({
      like: !i.like,
      dislike: false,
    }))
  }

  dislike = () => {
    this.setState(i => ({
      like: false,
      dislike: !i.dislike,
    }))
  }

  setSave = () => {
    this.setState(i => ({
      save: !i.save,
    }))
  }

  render() {
    const {obj, like, dislike, save} = this.state
    return (
      <div className="detailscont">
        <Header />
        <div className="detailsmini">
          <Sidebar />
          <div className="detailsright">
            <div className="rightcontent">
              <iframe
                src={`https://www.youtube.com/embed/${obj.video_url?.split(
                  'v=',
                )[1]}`}
                width="90%"
                height="350"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="video"
              />
              <h4>{obj.title}</h4>

              <div className="insidecont">
                <div className="ileft">
                  <p>{obj.view_count} Views</p>
                  <p>2 years ago</p>
                </div>

                <div className="iright">
                  <div className="d-iconcont">
                    <AiFillLike
                      style={{marginRight: '15px', color: like ? 'blue' : ''}}
                      onClick={this.setlike}
                    />

                    <button type="button">
                      <p>Like</p>
                    </button>
                  </div>

                  <div className="d-iconcont">
                    <AiFillDislike
                      style={{
                        marginRight: '15px',
                        color: dislike ? 'blue' : '',
                      }}
                      onClick={this.dislike}
                    />
                    <button type="button">
                      <p>Dislike</p>
                    </button>
                  </div>

                  <div className="d-iconcont">
                    <AiFillSave
                      style={{color: save ? 'blue' : ''}}
                      onClick={this.setSave}
                    />
                    <p>Save</p>
                  </div>
                </div>
              </div>

              <hr className="line" />

              <div className="down">
                <div className="dlogocont">
                  <img
                    src={obj.channel?.profile_image_url}
                    className="dlogo"
                    alt={obj.channel?.name}
                  />
                  <div className="dtext">
                    <p>{obj.channel?.name}</p>
                    <p>{obj.channel?.subscriber_count} subscribers</p>
                  </div>
                </div>
              </div>
              <p className="p">{obj.description}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Details
