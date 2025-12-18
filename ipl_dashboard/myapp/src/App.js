import {BrowserRouter, Switch, Route} from 'react-router-dom'
import Home from './components/Home/TeamCard'
import TeamCard from './components/TeamCard'

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/details/:id" component={TeamCard} />
      </Switch>
    </BrowserRouter>
  )
}

export default App
