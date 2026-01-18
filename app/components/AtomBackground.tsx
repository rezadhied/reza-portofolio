"use client";

import { useEffect, useRef } from "react";

type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    type: "float" | "fall";
};

export default function AtomBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let particles: Particle[] = [];
        let animationFrameId: number;
        let lastScrollY = window.scrollY; // Track previous scroll position

        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const particleCount = Math.floor((canvas.width * canvas.height) / 10000); // Density

            particles = [];
            for (let i = 0; i < particleCount; i++) {
                const type = Math.random() > 0.6 ? "fall" : "float"; // 40% fall, 60% float

                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 2 + 1,
                    type,
                });
            }
        };

        const update = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const scrollY = window.scrollY;
            const scrollDelta = scrollY - lastScrollY; // Calculate scroll speed/direction

            particles.forEach((p) => {
                // Draw
                let drawY = p.y;

                if (p.type === "float") {
                    drawY = p.y - scrollY;
                }
                // If "fall", p.y is relative to Viewport, so drawY = p.y (Sticky).

                // Only draw if visible
                if (drawY > -50 && drawY < canvas.height + 50) {
                    ctx.beginPath();
                    ctx.arc(p.x, drawY, p.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(52, 211, 153, 0.5)`; // Emerald-400
                    ctx.fill();
                }

                // Physics Update
                p.x += p.vx;
                p.y += p.vy;

                if (p.type === "float") {

                    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                } else {
                    p.vy += 0.05;

                    if (p.y > canvas.height - p.size) {
                        p.y = canvas.height - p.size;
                        p.vy *= -0.6;
                    }

                    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                }
            });

            animationFrameId = requestAnimationFrame(update);
        };

        init();
        update();

        const handleResize = () => {
            init();
        };

        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
        />
    );
}
