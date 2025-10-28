import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Projects from "./components/projects/Projects";
import CustomBespoke from "./components/custom-bespoke/CustomBespoke";
import WallInstallations from "./components/wall-installations/WallInstallations";
import RugsOnSale from "./components/rugs-on-sale/RugsOnSale";
import AboutUs from "./components/about-us/AboutUs";
import HandLoom from "./components/category/HandLoom";
import Knotted from "./components/category/Knotted";
import JuteDari from "./components/category/JuteDari";
import Belgium from "./components/category/Belgium";
import ShaggyDari from "./components/category/ShaggyDari";
import WoolDari from "./components/category/WoolDari";
import Tufted from "./components/category/Tufted";
import TopHeader from "./components/header/TopHeader";
import KnowMore from "./components/know-more/KnowMore";
import ScrollButton from "./components/ScrollButton";

// Add more pages as needed...

function App() {
  return (
    <Router>
      <TopHeader />
      <Header />
      <ScrollButton />
      <Routes>
        <Route path="/" element={<RugsOnSale />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/custom-bespoke" element={<CustomBespoke />} />
        <Route path="/wall-installations" element={<WallInstallations />} />
        <Route path="/shop/hand-loom" element={<HandLoom />} />
        <Route path="/shop/knotted" element={<Knotted />} />
        <Route path="/shop/jute-dari" element={<JuteDari />} />
        <Route path="/shop/belgium" element={<Belgium />} />
        <Route path="/shop/shaggy-dari" element={<ShaggyDari />} />
        <Route path="/shop/wool-dari" element={<WoolDari />} />
        <Route path="/shop/tufted" element={<Tufted />} />
        <Route path="/know-more" element={<KnowMore />} />
        {/* Add more <Route /> here for other nav links */}
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
