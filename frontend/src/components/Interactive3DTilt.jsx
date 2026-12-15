import { useState } from "react";

/**
 * Adds a gentle specular mouse-tilt hover depth to showcase cards on precision pointer devices
 * while keeping touch scrolling and reduced-motion accessibility completely smooth.
 */
export const Interactive3DTilt = ({ children, className = "" }) => {
  const [style, setStyle] = useState({});

  const handleMouseMove = (event) => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 5;
    const rotateX = (0.5 - py) * 5;
    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle((prev) =>
      prev.transform ? { transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" } : prev,
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};
