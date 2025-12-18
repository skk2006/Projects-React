// Write your code here
import './index.css'

const TabItem = props => {
  const {details, tabchange} = props
  const {tabId, displayText} = details

  const tabc = () => {
    tabchange(tabId)
  }

  return (
    <button className="butt" type="button" onClick={tabc}>
      {displayText}
    </button>
  )
}
export default TabItem
