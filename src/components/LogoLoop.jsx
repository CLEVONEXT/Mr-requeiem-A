import React from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiFigma,
  SiPhp,
  SiLaravel
} from "react-icons/si";

import "./LogoLoop.css";

const logos = [
  { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
   { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiPhp />, name: "PHP" },
  { icon: <SiLaravel />, name: "Laravel" },
];

export default function LogoLoop() {
  return (
    <div className="logo-loop">
      <div className="logo-track">
        {logos.concat(logos).map((logo, index) => (
          <div className="logo-item" key={index}>
            {logo.icon}
            <span>{logo.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}