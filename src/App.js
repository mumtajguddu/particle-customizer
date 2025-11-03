import React, { useState } from 'react';
import './App.css';
import ParticleBackground from './components/ParticleBackground';
import ControlPanel from './components/ControlPanel';
import EffectsPanel from './components/EffectsPanel';

function App() {
  const [particleConfig, setParticleConfig] = useState({
    // Core Settings
    particleCount: 150,
    particleSpeed: 2,
    particleSize: { min: 2, max: 8 },
    particleColor: '#ff7e5f',
    particleShape: 'circle',
    particleImage: '',
    
    // Connection Settings
    connectParticles: true,
    connectionDistance: 150,
    connectionColor: '#ffffff',
    connectionWidth: 1,
    
    // Physics Settings
    gravity: 0,
    friction: 0.95,
    repulsionForce: 1,
    attractionForce: 0.1,
    
    // Visual Effects
    opacity: 0.7,
    glow: false,
    trail: false,
    bloom: false,
    
    // Interaction
    interactivity: true,
    mouseForce: 100,
    touchForce: 50,
    
    // Multiple Systems
    systems: {
      main: { enabled: true, color: '#ff7e5f' },
      secondary: { enabled: false, color: '#4facfe' },
      tertiary: { enabled: false, color: '#00f2fe' }
    },
    
    // Background & Themes
    background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    themes: {
      default: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
      space: 'linear-gradient(135deg, #000428, #004e92)',
      fire: 'linear-gradient(135deg, #ff4e50, #f9d423)',
      ocean: 'linear-gradient(135deg, #2193b0, #6dd5ed)',
      nebula: 'linear-gradient(135deg, #667eea, #764ba2)',
      forest: 'linear-gradient(135deg, #0ba360, #3cba92)',
      sunset: 'linear-gradient(135deg, #ff6b6b, #ffa726)'
    },
    
    // Advanced Effects
    waveEffect: false,
    vortexEffect: false,
    explosionEffect: false,
    magneticField: false
  });

  const updateConfig = (key, value) => {
    setParticleConfig(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const applyTheme = (theme) => {
    setParticleConfig(prev => ({
      ...prev,
      background: prev.themes[theme]
    }));
  };

  const applyPreset = (presetName) => {
    const presets = {
      galaxy: {
        particleCount: 300,
        particleSpeed: 0.5,
        particleSize: { min: 1, max: 4 },
        glow: true,
        bloom: true,
        systems: {
          main: { enabled: true, color: '#ffffff' },
          secondary: { enabled: true, color: '#4facfe' },
          tertiary: { enabled: true, color: '#ff7e5f' }
        }
      },
      plasma: {
        particleCount: 200,
        particleSpeed: 1.5,
        repulsionForce: 2,
        glow: true,
        trail: true,
        magneticField: true
      },
      quantum: {
        particleCount: 100,
        particleSpeed: 3,
        connectionDistance: 200,
        waveEffect: true,
        vortexEffect: true
      },
      chaos: {
        particleCount: 500,
        particleSpeed: 4,
        gravity: 0.1,
        friction: 0.9,
        explosionEffect: true
      }
    };
    
    if (presets[presetName]) {
      Object.keys(presets[presetName]).forEach(key => {
        updateConfig(key, presets[presetName][key]);
      });
    }
  };

  return (
    <div className="App">
      <ParticleBackground config={particleConfig} />
      <ControlPanel 
        config={particleConfig} 
        updateConfig={updateConfig}
        applyTheme={applyTheme}
        applyPreset={applyPreset}
      />
      <EffectsPanel 
        config={particleConfig}
        updateConfig={updateConfig}
      />
    </div>
  );
}

export default App;