import React, { useRef, useEffect } from "react";

export default function Threads({
  color = [255,255,255],
  amplitude = 0.5,
  distance = 150
}) {

  const canvasRef = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 70;

    function resize(){
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * amplitude,
        vy: (Math.random() - 0.5) * amplitude
      });
    }

    function draw(){

      ctx.clearRect(0,0,canvas.width,canvas.height);

      for(let i=0;i<particles.length;i++){

        let p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if(p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x,p.y,2,0,Math.PI*2);
        ctx.fillStyle = `rgb(${color[0]},${color[1]},${color[2]})`;
        ctx.fill();

        for(let j=i+1;j<particles.length;j++){

          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx*dx + dy*dy);

          if(dist < distance){

            ctx.beginPath();
            ctx.moveTo(p.x,p.y);
            ctx.lineTo(p2.x,p2.y);

            ctx.strokeStyle =
            `rgba(${color[0]},${color[1]},${color[2]},${1 - dist/distance})`;

            ctx.stroke();
          }

        }

      }

      requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
    };

  }, [color, amplitude, distance]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:"absolute",
        top:0,
        left:0,
        width:"100%",
        height:"100%",
        zIndex:0
      }}
    />
  );

}