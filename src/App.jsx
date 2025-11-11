import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import HeroSits from "./pages/HeroSits";
import AboutSits from "./pages/AboutSits";
import Contact from "./pages/Contact";


const App = () => {
return (
<div>
<nav className="top-nav">
<div className="nav-inner">
<Link to="/" className="brand">SUSCOM IT</Link>
<div className="nav-links">
<Link to="/about">About</Link>
<Link to="/contact">Contact</Link>
</div>
</div>
</nav>


<Routes>
<Route path="/" element={<HeroSits />} />
<Route path="/about" element={<AboutSits />} />
<Route path="/contact" element={<Contact />} />
</Routes>


<footer className="site-footer">© {new Date().getFullYear()} Suscom Information Tecnology</footer>
</div>
);
};


export default App;