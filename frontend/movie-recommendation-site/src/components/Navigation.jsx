import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Login from './Login';
import Header from "../pages/Header";
import Home from "../pages/Home";

function Navigation() {
  console.log("Navigation Page");
  return (
    <div>
      <Router>
        <Route render={(props) => <Header {...props}/>} />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/Home" exact component={Home} />
          <Route path='/login' exact component={Login} />
        </Switch>
      </Router>
    </div>
  );
}

export default Navigation;
