import React from "react";
import "./header.css";
import NavListItem from "../components/NavListItem";
import navListData from "../data/navListData";
import Search from "../components/Search";
import Button from "../components/Button";
import { useHistory } from "react-router-dom";

function Header(props) {
  console.log("Header Page");
  const history = useHistory();

  const handleSignIn = () => {
    console.log("Clicked");
    props.history.push("/login");
    console.log("ok");
  };
  return (
    <header>
      <a href="#" className="logo">
        Cinema
      </a>
      <ul className="nav">
        {navListData.map((nav) => (
          <NavListItem key={nav._id} nav={nav} />
        ))}
      </ul>
      <Search />
      <Button
        icon={<ion-icon name="log-in-outline"></ion-icon>}
        name="Sign In"
        SignIn={handleSignIn}
      />
    </header>
  );
}

export default Header;
