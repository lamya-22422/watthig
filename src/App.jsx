// src/App.jsx
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Hero from "./assets/components/Hero";
// import ServicesSection from "./assets/components/ServicesSection"
import Navbar from "./assets/components/Navbar";
import SearchProperty from "./assets/components/SearchProperty";
import Footer from "./assets/components/Footer";

function App() { 
  const isDashboard = useLocation().pathname.includes("dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}
      <div className="min-h-[70vh]"> 
        <Routes> 
        <Route path="/Hero" element={<Hero />} /> 
        {/* <Route path="/ServicesSection" element={<ServicesSection  />} />  */}

          <Route path="/SearchProperty" element={<SearchProperty />} />  
        </Routes> 
      </div>
      {!isDashboard && <Footer />} 
    </>
  ); 
}

export default App;
