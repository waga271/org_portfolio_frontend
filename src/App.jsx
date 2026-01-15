import React from "react";
import Navbar from "./component/Navbar/Navbar";
import Hero from "./component/Hero/Hero";
import About from "./component/About/About";
import MyService from "./component/Myservice/Myservice";
import Portfolio from "./component/Portfolio/Portfolio";
import Contact from "./Component/Contact/Contact";
import Footer from "./Component/Footer/Footer";
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <MyService />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
