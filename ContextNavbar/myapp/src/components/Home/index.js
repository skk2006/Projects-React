import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const Home = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const cont = isDarkTheme ? 'dcont' : 'lcont'
      return (
        <div className="contClass">
          <Navbar />
          <div className={cont}>
            {isDarkTheme ? (
              <img
                src="https://assets.ccbp.in/frontend/react-js/home-dark-img.png"
                className="h"
                alt="home"
              />
            ) : (
              <img
                src="https://assets.ccbp.in/frontend/react-js/home-light-img.png"
                className="h"
                alt="home"
              />
            )}
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Home
