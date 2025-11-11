import React from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css";


const HeroSection = ({ title = "SIT", subtitle, link = "/contact", cta = "Contact Us" }) => {
const navigate = useNavigate();
return (
<section className="hero">
<div className="hero-inner">
<h1>{title}</h1>
{subtitle && <p className="hero-sub">{subtitle}</p>}
<div className="hero-actions">
<button onClick={() => navigate(link)} className="btn-primary">{cta}</button>
</div>
</div>
</section>
);
};


export default HeroSection;