import "./App.css";
import Header from "./pages/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";

import Navigation from "./components/Navigation";
import React from "react";
import Main from "./pages/Main";

function App() {
  return (
    <div className="main">
      <Header />
      <Navigation />
    </div>
  );
}
export default App;
