import React, { useState } from "react";
import "./Home.css";
import Header from "../../components/Header/Header";
import ExporeMenu from "../../components/ExploreMenu/ExporeMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import AppDownload from "../../components/AppDownload/AppDownload";

const Home = () => {
  const [category, setCategory] = useState("All");
  return (
    <div>
      <Header></Header>
      <ExporeMenu category={category} setCategory={setCategory}></ExporeMenu>
      <FoodDisplay category={category} />
      <AppDownload></AppDownload>
    </div>
  );
};

export default Home;
