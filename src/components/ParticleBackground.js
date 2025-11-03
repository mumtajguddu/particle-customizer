import React, { useRef, useEffect, useCallback, useState } from 'react';

const ParticleBackground = ({ config }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ 
    x: 0, y: 0, 
    isInteracting: false,
    force: 0,
    lastX: 0,
    lastY: 0
  });
  const [loadedImages, setLoadedImages] = useState(new Map());
  const timeRef = useRef(0);

  // Particle System Class - MOVED OUTSIDE OF COMPONENT
  class ParticleSystem {
    constructor(color, countModifier = 1) {
      this.particles = [];
      this.color = color;
      this.countModifier = countModifier;
    }

    createParticle(canvas, systemConfig) {
      return new Particle(canvas, this.color, systemConfig);
    }

    initialize(canvas, config) {
      const count = Math.floor(config.particleCount * this.countModifier);
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push(this.createParticle(canvas, config));
      }
    }
  }

  // Particle Class - MOVED OUTSIDE OF COMPONENT
  class Particle {
    constructor(canvas, color, config) {
      this.canvas = canvas;
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * (config.particleSize.max - config.particleSize.min) + config.particleSize.min;
      this.speedX = (Math.random() - 0.5) * config.particleSpeed;
      this.speedY = (Math.random() - 0.5) * config.particleSpeed;
      this.originalSpeedX = this.speedX;
      this.originalSpeedY = this.speedY;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 2;
      this.color = color;
      this.opacity = config.opacity || 0.7;
      this.trail = [];
      this.maxTrailLength = 5;
      this.life = 1;
      this.age = 0;
      this.maxAge = 1000 + Math.random() * 2000;
    }

    update(time, config, mouse) {
      this.age++;
      
      // Particle aging and rebirth
      if (this.age > this.maxAge) {
        this.reset();
        return;
      }

      this.life = 1 - (this.age / this.maxAge);

      // Store position for trail
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > this.maxTrailLength) {
        this.trail.shift();
      }

      // Advanced physics
      this.applyPhysics(config, mouse, time);
      this.applyEffects(config, time);

      // Move particle
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;

      // Boundary handling with wrap-around
      this.handleBoundaries();

      // Gradually return to original behavior
      this.speedX += (this.originalSpeedX - this.speedX) * 0.02;
      this.speedY += (this.originalSpeedY - this.speedY) * 0.02;
    }

    applyPhysics(config, mouse, time) {
      // Gravity
      this.speedY += config.gravity || 0;

      // Friction
      this.speedX *= config.friction || 0.95;
      this.speedY *= config.friction || 0.95;

      // Mouse interaction
      if (config.interactivity && mouse.isInteracting) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          const angle = Math.atan2(dy, dx);
          const force = (150 - distance) / 50 * mouse.force * 0.1;
          
          if ((config.repulsionForce || 1) > 0) {
            this.speedX += Math.cos(angle) * force * (config.repulsionForce || 1);
            this.speedY += Math.sin(angle) * force * (config.repulsionForce || 1);
          }
        }
      }

      // Magnetic field effect
      if (config.magneticField) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const dx = centerX - this.x;
        const dy = centerY - this.y;
        const distanceToCenter = Math.sqrt(dx * dx + dy * dy);
        
        if (distanceToCenter > 50) {
          const angle = Math.atan2(dy, dx);
          const force = 0.1;
          this.speedX += Math.cos(angle) * force;
          this.speedY += Math.sin(angle) * force;
        }
      }

      // Wave effect
      if (config.waveEffect) {
        const wave = Math.sin(time * 0.001 + this.x * 0.01) * 0.5;
        this.speedY += wave;
      }

      // Vortex effect
      if (config.vortexEffect) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const dx = this.x - centerX;
        const dy = this.y - centerY;
        const distanceToCenter = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);
        
        const vortexStrength = 0.2;
        this.speedX += Math.cos(angle + Math.PI / 2) * vortexStrength;
        this.speedY += Math.sin(angle + Math.PI / 2) * vortexStrength;
      }
    }

    applyEffects(config, time) {
      // Explosion effect
      if (config.explosionEffect) {
        if (Math.random() < 0.002) {
          const angle = Math.random() * Math.PI * 2;
          const force = 10 + Math.random() * 5;
          this.speedX += Math.cos(angle) * force;
          this.speedY += Math.sin(angle) * force;
        }
      }
    }

    handleBoundaries() {
      // Wrap around edges
      if (this.x < -this.size) this.x = this.canvas.width + this.size;
      if (this.x > this.canvas.width + this.size) this.x = -this.size;
      if (this.y < -this.size) this.y = this.canvas.height + this.size;
      if (this.y > this.canvas.height + this.size) this.y = -this.size;
    }

    reset() {
      this.x = Math.random() * this.canvas.width;
      this.y = Math.random() * this.canvas.height;
      this.age = 0;
      this.life = 1;
      this.trail = [];
    }

    draw(ctx, config, loadedImages) {
      const currentOpacity = this.opacity * this.life;
      
      // Draw trail
      if (config.trail && this.trail.length > 1) {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = currentOpacity * 0.3;
        
        ctx.beginPath();
        ctx.moveTo(this.trail[0].x, this.trail[0].y);
        for (let i = 1; i < this.trail.length; i++) {
          ctx.lineTo(this.trail[i].x, this.trail[i].y);
        }
        ctx.stroke();
        ctx.globalAlpha = currentOpacity;
      }

      // Draw glow
      if (config.glow) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
      }

      if (config.particleShape === 'image' && config.particleImage && loadedImages.has(config.particleImage)) {
        this.drawImage(ctx, currentOpacity, config);
      } else {
        this.drawShape(ctx, currentOpacity, config);
      }

      // Reset shadow
      ctx.shadowBlur = 0;
    }

    drawImage(ctx, opacity, config) {
      const img = loadedImages.get(config.particleImage);
      if (!img) return;

      const size = this.size * 2;
      
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.drawImage(img, -size/2, -size/2, size, size);
      ctx.restore();
    }

    drawShape(ctx, opacity, config) {
      ctx.fillStyle = this.color;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      
      switch(config.particleShape) {
        case 'triangle':
          ctx.moveTo(this.x, this.y - this.size);
          ctx.lineTo(this.x - this.size, this.y + this.size);
          ctx.lineTo(this.x + this.size, this.y + this.size);
          break;
        case 'square':
          ctx.rect(this.x - this.size/2, this.y - this.size/2, this.size, this.size);
          break;
        case 'star':
          this.drawStar(ctx, this.x, this.y, 5, this.size, this.size/2);
          break;
        case 'polygon':
          this.drawPolygon(ctx, this.x, this.y, this.size, 6);
          break;
        case 'heart':
          this.drawHeart(ctx, this.x, this.y, this.size);
          break;
        default: // circle
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      }
      
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
      let rot = Math.PI / 2 * 3;
      let step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      
      for (let i = 0; i < spikes; i++) {
        const x1 = cx + Math.cos(rot) * outerRadius;
        const y1 = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x1, y1);
        rot += step;

        const x2 = cx + Math.cos(rot) * innerRadius;
        const y2 = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x2, y2);
        rot += step;
      }
      
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
    }

    drawPolygon(ctx, cx, cy, radius, sides) {
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const angle = (i * 2 * Math.PI / sides) - Math.PI / 2;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
    }

    drawHeart(ctx, x, y, size) {
      ctx.beginPath();
      ctx.moveTo(x, y + size/3);
      // left top curve
      ctx.bezierCurveTo(
        x, y, 
        x - size/2, y, 
        x - size/2, y + size/3
      );
      // left bottom curve
      ctx.bezierCurveTo(
        x - size/2, y + size/1.2, 
        x, y + size/1.2, 
        x, y + size
      );
      // right bottom curve
      ctx.bezierCurveTo(
        x, y + size/1.2, 
        x + size/2, y + size/1.2, 
        x + size/2, y + size/3
      );
      // right top curve
      ctx.bezierCurveTo(
        x + size/2, y, 
        x, y, 
        x, y + size/3
      );
      ctx.closePath();
    }
  }

  // Update body background
  useEffect(() => {
    document.body.style.background = config.background;
    document.body.style.transition = 'background 0.5s ease';
  }, [config.background]);

  // Preload images
  useEffect(() => {
    if (config.particleShape === 'image' && config.particleImage) {
      const loadImage = async () => {
        try {
          const img = new Image();
          img.src = config.particleImage;
          
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
          });
          
          setLoadedImages(prev => new Map(prev.set(config.particleImage, img)));
        } catch (error) {
          console.error('Failed to load image:', error);
        }
      };
      
      loadImage();
    }
  }, [config.particleImage, config.particleShape]);

  // Enhanced mouse handling
  const handleMouseMove = useCallback((event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    
    mouseRef.current.lastX = mouseRef.current.x;
    mouseRef.current.lastY = mouseRef.current.y;
    
    mouseRef.current.x = event.clientX - rect.left;
    mouseRef.current.y = event.clientY - rect.top;
    mouseRef.current.isInteracting = true;
    
    // Calculate mouse velocity for force
    const dx = mouseRef.current.x - mouseRef.current.lastX;
    const dy = mouseRef.current.y - mouseRef.current.lastY;
    mouseRef.current.force = Math.min(Math.sqrt(dx * dx + dy * dy) * 2, 50);
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current.isInteracting = false;
    mouseRef.current.force = 0;
  }, []);

  // CREATE NEW PARTICLES AT CLICK POSITION
  const createParticlesAtClick = useCallback((x, y, config) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const systems = particlesRef.current;
    if (!systems || systems.length === 0) return;

    // Number of particles to create on click
    const particlesToCreate = 10;
    
    // Get the main system (first system)
    const mainSystem = systems[0];
    
    for (let i = 0; i < particlesToCreate; i++) {
      // Create new particle at click position
      const newParticle = new Particle(canvas, mainSystem.color, config);
      
      // Set position to click location
      newParticle.x = x;
      newParticle.y = y;
      
      // Random direction and speed
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      newParticle.speedX = Math.cos(angle) * speed;
      newParticle.speedY = Math.sin(angle) * speed;
      
      // Random size
      newParticle.size = Math.random() * (config.particleSize.max - config.particleSize.min) + config.particleSize.min;
      
      // Add to system
      mainSystem.particles.push(newParticle);
    }
    
    console.log(`Created ${particlesToCreate} new particles at (${x}, ${y})`);
  }, []);

  // CLICK HANDLER - CREATE NEW PARTICLES
  const handleMouseClick = useCallback((event) => {
    if (!config.interactivity) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    // Create new particles at click position
    createParticlesAtClick(clickX, clickY, config);
    
  }, [config, createParticlesAtClick]); // FIXED: Added createParticlesAtClick dependency

  const handleTouchMove = useCallback((event) => {
    event.preventDefault();
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const rect = canvas.getBoundingClientRect();
      
      mouseRef.current.x = touch.clientX - rect.left;
      mouseRef.current.y = touch.clientY - rect.top;
      mouseRef.current.isInteracting = true;
      mouseRef.current.force = config.touchForce || 50;
    }
  }, [config.touchForce]);

  const handleTouchEnd = useCallback(() => {
    mouseRef.current.isInteracting = false;
    mouseRef.current.force = 0;
  }, []);

  // Draw connections between particles
  const drawConnections = (ctx, systems, config) => {
    ctx.strokeStyle = config.connectionColor || '#ffffff';
    ctx.lineWidth = config.connectionWidth || 1;
    
    const allParticles = systems.flatMap(system => system.particles);
    
    for (let i = 0; i < allParticles.length; i++) {
      for (let j = i + 1; j < allParticles.length; j++) {
        const dx = allParticles[i].x - allParticles[j].x;
        const dy = allParticles[i].y - allParticles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < (config.connectionDistance || 150)) {
          const opacity = 1 - (distance / (config.connectionDistance || 150));
          ctx.globalAlpha = opacity * 0.3;
          ctx.beginPath();
          ctx.moveTo(allParticles[i].x, allParticles[i].y);
          ctx.lineTo(allParticles[j].x, allParticles[j].y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  };

  // Initialize systems and animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleMouseClick);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);

    // Initialize particle systems
    const systems = [];
    if (config.systems?.main?.enabled) {
      systems.push(new ParticleSystem(config.systems.main.color || '#ff7e5f', 1));
    }
    if (config.systems?.secondary?.enabled) {
      systems.push(new ParticleSystem(config.systems.secondary.color || '#4facfe', 0.7));
    }
    if (config.systems?.tertiary?.enabled) {
      systems.push(new ParticleSystem(config.systems.tertiary.color || '#00f2fe', 0.5));
    }

    // If no systems are enabled, enable main system by default
    if (systems.length === 0) {
      systems.push(new ParticleSystem('#ff7e5f', 1));
    }

    systems.forEach(system => system.initialize(canvas, config));
    
    // Store systems reference for click interactions
    particlesRef.current = systems;

    // Animation loop
    const animate = (time) => {
      timeRef.current = time;
      
      // Clear with bloom effect
      if (config.bloom) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      // Update and draw all systems
      systems.forEach(system => {
        system.particles.forEach(particle => {
          particle.update(time, config, mouseRef.current);
          particle.draw(ctx, config, loadedImages);
        });
      });

      // Draw connections between particles of all systems
      if (config.connectParticles) {
        drawConnections(ctx, systems, config);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleMouseClick);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [config, handleMouseMove, handleMouseLeave, handleMouseClick, handleTouchMove, handleTouchEnd, loadedImages]); // FIXED: Removed ParticleSystem dependency

  return (
    <div className="particles-container">
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
          cursor: 'pointer'
        }}
      />
    </div>
  );
};

export default ParticleBackground;