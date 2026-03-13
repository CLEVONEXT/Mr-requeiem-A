import { useState, useEffect } from "react";
import "./App.css";

import Loader from "./components/Loader";
import CardNav from "./components/CardNav";
import ShuffleText from "./components/ShuffleText";
import ScrollVelocity from "./components/ScrollVelocity";
import ProfileCard from "./components/ProfileCard";
import ScrollReveal from "./components/ScrollReveal";
import LogoLoop from "./components/LogoLoop";
import Contact from "./components/Contacts";
import Threads from "./components/Threads";
import HeroText from "./components/HeroText";
import Gallery from "./pages/Gallery";

import {
  SiHtml5,
  SiJavascript,
  SiTailwindcss,
  SiPhp,
  SiLaravel,
  SiFigma
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

import foto from "./assets/foto.png";

function App() {

const [loading, setLoading] = useState(true);

useEffect(() => {
setTimeout(() => {
setLoading(false);
}, 3000);
}, []);

if (loading) {
return <Loader />;
}

/* NAVIGATION */

const items = [
{
label: "Home",
bgColor: "#0D0716",
textColor: "#fff",
links: [{ label: "Home", href: "#home" }]
},
{
label: "About",
bgColor: "#170D27",
textColor: "#fff",
links: [{ label: "About Me", href: "#about" }]
},
{
label: "Skills",
bgColor: "#1F1333",
textColor: "#fff",
links: [{ label: "My Skills", href: "#skills" }]
},
{
label: "Gallery",
bgColor: "#21163A",
textColor: "#fff",
links: [{ label: "Gallery", href: "#gallery" }]
},
{
label: "Contact",
bgColor: "#271E37",
textColor: "#fff",
links: [{ label: "Contact", href: "#contact" }]
}
];

/* TECH STACK */

const techLogos = [
{ node: <SiHtml5 />, title: "HTML" },
{ node: <FaCss3Alt />, title: "CSS" },
{ node: <SiJavascript />, title: "JavaScript" },
{ node: <SiTailwindcss />, title: "Tailwind" },
{ node: <SiPhp />, title: "PHP" },
{ node: <SiLaravel />, title: "Laravel" },
{ node: <SiFigma />, title: "Figma" }
];
return (

<div className="app">

<CardNav items={items} />

{/* HERO */}

<section id="home" className="hero">

<Threads
color={[255,255,255]}
amplitude={0.5}
distance={150}
/>

<div className="hero-text">

<ShuffleText text="CLEVONEXT" />

<HeroText />

</div>

</section>

{/* SCROLL TEXT */}

<section className="scroll-section">

<ScrollVelocity
texts={["Cyber Security","Software Engineering"]}
velocity={100}
className="custom-scroll-text"
/>

</section>

{/* ABOUT */}
<section id="about" className="about-profile">

<div className="about-bg">

<Threads
amplitude={1}
distance={0}
enableMouseInteraction
/>

</div>

<div className="about">

<h2>ABOUT ME</h2>

<ScrollReveal>
Saya adalah seorang developer yang memiliki ketertarikan besar
dalam dunia teknologi, khususnya pada bidang software engineering
dan cyber security.
</ScrollReveal>

<ScrollReveal>
Saat ini saya fokus mempelajari serta mengembangkan kemampuan
dalam membangun website modern menggunakan React dan berbagai
tools pengembangan web lainnya.
</ScrollReveal>

<ScrollReveal>
Saya juga memiliki minat dalam teknologi robotik serta
pengembangan sistem yang dapat membantu memecahkan berbagai
permasalahan di dunia nyata.
</ScrollReveal>

</div>

<ProfileCard
name="CLEVONEXT"
avatarUrl={foto}
/>

</section>

{/* SCROLL TEXT */}

<section className="scroll-section">

<ScrollVelocity
texts={["Cyber Security","Software Engineering"]}
velocity={100}
className="custom-scroll-text"
/>

</section>

{/* SKILLS */}

<section id="skills" className="logo-loop-section">


<LogoLoop
logos={techLogos}
speed={2000}
direction="left"
logoHeight={50}
gap={80}
pauseOnHover
scaleOnHover
fadeOut
/>
<h2 className="section-title">SKILLS</h2>

<div className="skills-hover">

{techLogos.map((tech,index)=>(

<div key={index} className="skill-card">

<div className="skill-icon">
{tech.node}
</div>

<p>{tech.title}</p>

</div>

))}

</div>

<div className="skills-progress">



</div>

<LogoLoop
logos={techLogos}
speed={2000}
direction="right"
logoHeight={50}
gap={80}
pauseOnHover
scaleOnHover
fadeOut
/>

</section>

{/* GALLERY */}

<section id="gallery" className="gallery-section">

<h2 className="section-title">PROJECT GALLERY</h2>

<Gallery />

</section>

{/* CONTACT */}

<section id="contact">

<Contact />

</section>

</div>

);

}

export default App;