import { useEffect, useRef } from "react";
import "../App.css";

const Cursor = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#F59E0B", "#FACC15", "#A855F7"]; // GlamAura palette
    const stars = [];

    class Star {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = 1;
        this.velocityY = Math.random() * 0.5 - 0.25;
        this.velocityX = Math.random() * 0.5 - 0.25;
      }

      hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }

      draw(ctx) {
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 20;
        ctx.fillStyle = this.hexToRgba(this.color, this.alpha);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      update() {
        this.x += this.velocityX;
        this.y += this.velocityY;
        this.alpha -= 0.01;
      }
    }

    const spawnStar = (x, y) => {
      stars.push(new Star(x, y));
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = stars.length - 1; i >= 0; i--) {
        const star = stars[i];
        star.update();
        star.draw(ctx);
        if (star.alpha <= 0) stars.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      for (let i = 0; i < 2; i++) spawnStar(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return <canvas ref={canvasRef} className="magic-cursor"></canvas>;
};

export default Cursor;
