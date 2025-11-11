import React from "react";
import HeroSection from "../Components/Herosection";


const HeroSits = () => {
return (
<>
<HeroSection
title="Suscom Information Technology"
subtitle="Simple. Reliable. Smart IT Solutions."
link="/contact"
cta="Get in Touch"
/>


{/* Quick intro + CTA */}
<section style={{ padding: '40px 7%' }}>
<div style={{ maxWidth: 1000, margin: '0 auto' }}>
<h2>Welcome to Suscom Information Technology (SIT)</h2>
<p>
We deliver software, web and mobile apps using modern technologies. Scroll to learn more or visit the About page.
</p>
</div>
</section>
</>
);
};


export default HeroSits;