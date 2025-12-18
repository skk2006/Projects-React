import {Component} from 'react'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    income: 0,
    expense: 0,
    type: transactionTypeOptions[0].optionId,
    title: '',
    amount: '',
    history: [],
  }

  hTitle = event => {
    this.setState({
      title: event.target.value,
    })
  }

  hAmount = event => {
    this.setState({
      amount: event.target.value,
    })
  }

  htype = event => {
    this.setState({
      type: event.target.value,
    })
  }

  sub = event => {
    event.preventDefault()
    const {amount, type, income} = this.state
    const a = parseInt(amount)
    if (type === 'INCOME') {
      this.setState(i => ({
        income: i.income + a,
      }))
    } else {
      this.setState(i => ({
        expense: i.expense + a,
      }))
    }
    const dict = {
      id: Date.now(),
      type,
      amount,
      income,
    }
    this.setState(i => ({
      history: [...i.history, dict],
      title: '',
      amount: '',
    }))
  }

  del = id => {
    const {history} = this.state
    this.setState({
      history: history.filter(i => i.id !== id),
    })
  }

  render() {
    const {income, expense, title, amount, type, history} = this.state
    const balance = income - expense

    return (
      <div className="cont">
        <div className="minicont">
          <div className="card">
            <h1 className="h">Hi, Richard</h1>
            <p1 className="p">Welcome back to your Money Manager</p1>
          </div>
          <div className="card1">
            <div className="c">
              <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
                className="pic"
                alt="balance"
              />
              <div className="text">
                <h1 className="inbox">Your Balance</h1>
                <p>RS {balance}</p>
              </div>
            </div>
            <div className="c1">
              <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
                alt="income"
                className="pic"
              />
              <div className="text">
                <h1 className="inbox">Your Income</h1>
                <p>RS {income}</p>
              </div>
            </div>
            <div className="c2">
              <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
                alt="expenses"
                className="pic"
              />
              <div className="text">
                <h1 className="inbox">Your Expenses</h1>
                <p>RS {expense}</p>
              </div>
            </div>
          </div>
          <div className="fromcont">
            <div className="transaction">
              <form className="t" onSubmit={this.sub}>
                <h1 className="title">Add Transaction</h1>
                <label htmlFor="title">TITLE</label>
                <br />
                <input
                  className="inp"
                  type="text"
                  id="title"
                  value={title}
                  onChange={this.hTitle}
                />
                <br />
                <label htmlFor="amnt">AMOUNT</label>
                <br />
                <input
                  className="inp"
                  type="text"
                  id="amnt"
                  value={amount}
                  onChange={this.hAmount}
                />
                <br />
                <label htmlFor="type">TYPE</label>
                <br />
                <select
                  id="type"
                  className="inp"
                  value={type}
                  onChange={this.htype}
                >
                  {transactionTypeOptions.map(i => (
                    <option key={i.optionId} value={i.optionId}>
                      {i.displayText}
                    </option>
                  ))}
                </select>
                <button className="add" onClick={this.addbutton} type="submit">
                  Add
                </button>
              </form>
            </div>
            <div className="history">
              <h1 className="title">HISTORY</h1>
              <ul className="ul">
                {history.map(i => (
                  <TransactionItem key={i.id} details={i} del={this.del} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default MoneyManager
