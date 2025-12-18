// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {details} = props
  const {suggestion} = details

  return (
    <li className="li">
      <p className="element">{suggestion}</p>
    </li>
  )
}
export default SuggestionItem
