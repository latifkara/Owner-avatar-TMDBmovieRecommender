import React from "react";
import "./main.css";
import Schedule from "./Schedule";

function Main({ recommendations }) {
  return (
    <main>
      <Schedule recommendations={recommendations} />
    </main>
    //
  );
}

export default Main;
