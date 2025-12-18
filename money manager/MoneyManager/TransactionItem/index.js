import './index.css'

const TransactionItem = props => {
  const {details, del} = props
  const {title, amount, type, id} = details
  const ondelete = () => {
    del(id)
  }

  return (
    <li className="li">
      <p className="p">{title}</p>
      <p className="p">{amount}</p>
      <p className="p">{type}</p>
      <button type="button" onClick={ondelete}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
          alt="delete"
          className="icon"
        />
      </button>
    </li>
  )
}
export default TransactionItem
