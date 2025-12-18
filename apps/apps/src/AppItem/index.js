// Write your code here
import './index.css'

const AppItem = props => {
  const {details} = props
  const {imageUrl, appName} = details

  return (
    <li className="appcont">
      <img src={imageUrl} alt={appName} className="appimg" />
      <p>{appName}</p>
    </li>
  )
}
export default AppItem
