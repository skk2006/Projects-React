// Write your code here
import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const About = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const abt = isDarkTheme ? 'dabt' : 'labt'
      return (
        <div className="cont">
          <Navbar />
          <div className={abt}>
            {isDarkTheme ? (
              <img
                src="https://assets.ccbp.in/frontend/react-js/about-light-img.png"
                className="h"
                alt="about"
              />
            ) : (
              <img
                src="https://assets.ccbp.in/frontend/react-js/about-light-img.png"
                className="h"
                alt="about"
              />
            )}
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default About
