
import React from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";
import Home from "./pages/Home";

import "./App.css";
import "./mobile.css";

export default function App() {
  return (
    <>
      <Navbar />

      <Home />

      <Footer />

      <MobileNav />
    </>
  );
}
