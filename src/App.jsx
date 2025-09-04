import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Aggence from "./pages/Aggence";
import Projects from "./pages/Projects";
import Navbar from "./components/navigation/Navbar";
import FullscreenNav from "./components/navigation/FullscreenNav";

const App = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <FullscreenNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Aggence" element={<Aggence />} />
        <Route path="/Projects" element={<Projects />} />
      </Routes>
    </div>
  );
};

export default App;
