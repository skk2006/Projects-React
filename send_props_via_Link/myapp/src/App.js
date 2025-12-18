import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Home from './Home';
import Notfound from './Notfound';
import Details from './Details';

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/details" component={Details} />
      <Route component={Notfound} />
    </Switch>
  </BrowserRouter>
);

export default App;
