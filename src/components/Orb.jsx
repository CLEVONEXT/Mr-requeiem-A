import React, { useRef, useEffect } from "react";

export default function Orb({
  hoverIntensity = 1.5,
  rotateOnHover = true,
  hue = 200,
  backgroundColor = "#000",
}) {

  const canvasRef = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    let angle = 0;
    let hover = false;

    function draw(){

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0,0,width,height);

      const x = width/2;
      const y = height/2;

      const radius = 150;

      const gradient = ctx.createRadialGradient(
        x,y,10,
        x,y,radius
      );

      gradient.addColorStop(0, `hsl(${hue},100%,70%)`);
      gradient.addColorStop(1, `hsl(${hue},100%,20%)`);

      ctx.beginPath();
      ctx.arc(x,y,radius,0,Math.PI*2);
      ctx.fillStyle = gradient;
      ctx.fill();

      angle += hover ? 0.05 * hoverIntensity : 0.01;

      ctx.strokeStyle = `hsl(${hue},100%,60%)`;
      ctx.lineWidth = 2;

      for(let i=0;i<20;i++){

        let a = angle + i;

        ctx.beginPath();
        ctx.moveTo(x,y);

        ctx.lineTo(
          x + Math.cos(a)*radius,
          y + Math.sin(a)*radius
        );

        ctx.stroke();

      }

      requestAnimationFrame(draw);

    }

    draw();

    canvas.addEventListener("mouseenter", () => hover = true);
    canvas.addEventListener("mouseleave", () => hover = false);

  }, [hoverIntensity, rotateOnHover, hue, backgroundColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width:"100%",
        height:"100%",
        display:"block"
      }}
    />
  );

}