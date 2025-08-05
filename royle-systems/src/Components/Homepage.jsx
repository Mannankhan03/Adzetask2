import React from "react";
import Navbar from "../Pages/Navbar/Navbar";
import Hero from "../Pages/Hero/Hero";
import Herosec2 from "../Pages/Herosec2/Herosec2";
import Herosec3 from "../Pages/Herosec3/Herosec3";

const Homepage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Herosec2 />
      <Herosec3 />
    </div>
  );
};

export default Homepage;
