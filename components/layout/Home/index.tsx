import React from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import { Arrival } from "./Arrival";

const Home = () => {
  return (
    <main className="bg-white max-w-7xl mx-auto">
      <Hero />
      <Categories />
      <Arrival />
    </main>
  );
};

export default Home;
