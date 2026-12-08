import React, { useState } from "react";
import Banner from "./Banner";
import Main from "./Main";

function Home() {
  const [recommendations, setRecommendations] = useState([]);

  return (
    <div>
      <Banner onRecommendations={setRecommendations} />
      <Main recommendations={recommendations} />
    </div>
  );
}

export default Home;
