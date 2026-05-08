import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ServiceCard3DProps {
  title: string;
  description?: string;
  icon: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function ServiceCard3D({ title, description, icon, className, onClick }: ServiceCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Rotate slightly
    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      style={{ perspective: "1000px" }}
      className={cn("w-full cursor-pointer h-full", className)}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        animate={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          translateZ: isHovered ? 20 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className={cn(
          "relative h-full w-full rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all duration-200",
          isHovered ? "border-primary/50 shadow-[0_0_30px_-5px_rgba(56,189,248,0.4)]" : ""
        )}
      >
        <div style={{ transform: "translateZ(30px)" }} className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
          {icon}
        </div>
        <h3 style={{ transform: "translateZ(20px)" }} className="mb-2 text-xl font-bold">{title}</h3>
        {description && (
          <p style={{ transform: "translateZ(10px)" }} className="text-muted-foreground">{description}</p>
        )}
      </motion.div>
    </div>
  );
}
