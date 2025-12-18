// Write your code here
import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const cont = isDarkTheme ? 'dcont' : 'lcont'
      return (
        <div className="cont">
          <Navbar />
          <main className={cont}>
            <h1>Lost Your Way</h1>
            <p>We cannot seem to find the page</p>
            <img
              src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
              alt="not found"
              className="h"
            />
          </main>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default NotFound
