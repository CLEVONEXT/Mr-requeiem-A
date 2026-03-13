import { useEffect, useState } from "react";

const roles = [
  "Cyber Security",
  "Software Engineer",
  "Developer"
];

export default function HeroText() {

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-rotate">
      {roles[index]}
    </div>
  );
}