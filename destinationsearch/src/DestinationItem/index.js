// Write your code here
import './index.css'

const DestinationItem = props => {
  const {details} = props
  const {imgUrl, name} = details

  return (
    <li className="li">
      <img src={imgUrl} alt={name} className="img" />
      <p className="para">{name}</p>
    </li>
  )
}
export default DestinationItem
