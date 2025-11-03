import React from 'react';

const ControlPanel = ({ config, updateConfig, applyTheme }) => {
  const presets = {
    calm: { particleCount: 50, particleSpeed: 1, connectionDistance: 100 },
    energetic: { particleCount: 150, particleSpeed: 3, connectionDistance: 200 },
    dense: { particleCount: 300, particleSpeed: 0.5, connectionDistance: 80 },
    sparse: { particleCount: 30, particleSpeed: 1.5, connectionDistance: 250 }
  };

  const applyPreset = (presetName) => {
    const preset = presets[presetName];
    Object.keys(preset).forEach(key => {
      updateConfig(key, preset[key]);
    });
  };

  return (
    <div className="control-panel">
      <div className="panel-header">
        <h1>Particle Customizer</h1>
        <p>Real-time particle animation controls</p>
      </div>

      {/* Theme Selection */}
      <div className="control-group">
        <h3>🎨 Themes</h3>
        <div className="theme-buttons">
          {Object.keys(config.themes).map(theme => (
            <button
              key={theme}
              className="theme-btn"
              onClick={() => applyTheme(theme)}
            >
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Particle Settings */}
      <div className="control-group">
        <h3>⚡ Particles</h3>
        
        <div className="control-row">
          <label>Count</label>
          <div className="slider-container">
            <input
              type="range"
              min="10"
              max="500"
              value={config.particleCount}
              onChange={(e) => updateConfig('particleCount', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.particleCount}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Speed</label>
          <div className="slider-container">
            <input
              type="range"
              min="0.1"
              max="5"
              step="0.1"
              value={config.particleSpeed}
              onChange={(e) => updateConfig('particleSpeed', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.particleSpeed}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Color</label>
          <input
            type="color"
            value={config.particleColor}
            onChange={(e) => updateConfig('particleColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="control-row">
          <label>Shape</label>
          <select
            value={config.particleShape}
            onChange={(e) => updateConfig('particleShape', e.target.value)}
            className="select-dropdown"
          >
            <option value="circle">Circle</option>
            <option value="triangle">Triangle</option>
            <option value="polygon">Polygon</option>
            <option value="star">Star</option>
            <option value="edge">Edge</option>
          </select>
        </div>

        <div className="control-row">
          <label>Size Range</label>
          <div className="size-controls">
            <input
              type="number"
              min="0.1"
              max="10"
              step="0.1"
              value={config.particleSize.min}
              onChange={(e) => updateConfig('particleSize', { 
                ...config.particleSize, 
                min: parseFloat(e.target.value) 
              })}
              className="size-input"
              placeholder="Min"
            />
            <input
              type="number"
              min="0.1"
              max="10"
              step="0.1"
              value={config.particleSize.max}
              onChange={(e) => updateConfig('particleSize', { 
                ...config.particleSize, 
                max: parseFloat(e.target.value) 
              })}
              className="size-input"
              placeholder="Max"
            />
          </div>
        </div>
      </div>

      {/* Connection Settings */}
      <div className="control-group">
        <h3>🔗 Connections</h3>
        
        <div className="control-row">
          <label>Enable</label>
          <div 
            className={`toggle-switch ${config.connectParticles ? 'active' : ''}`}
            onClick={() => updateConfig('connectParticles', !config.connectParticles)}
          ></div>
        </div>

        <div className="control-row">
          <label>Distance</label>
          <div className="slider-container">
            <input
              type="range"
              min="50"
              max="300"
              value={config.connectionDistance}
              onChange={(e) => updateConfig('connectionDistance', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.connectionDistance}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Color</label>
          <input
            type="color"
            value={config.connectionColor}
            onChange={(e) => updateConfig('connectionColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="control-row">
          <label>Width</label>
          <div className="slider-container">
            <input
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={config.connectionWidth}
              onChange={(e) => updateConfig('connectionWidth', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.connectionWidth}</span>
          </div>
        </div>
      </div>

      {/* Interactivity */}
      <div className="control-group">
        <h3>🎯 Interactivity</h3>
        <div className="control-row">
          <label>Mouse Effects</label>
          <div 
            className={`toggle-switch ${config.interactivity ? 'active' : ''}`}
            onClick={() => updateConfig('interactivity', !config.interactivity)}
          ></div>
        </div>
        <p className="info-text">Hover to repel • Click to push particles</p>
      </div>

      {/* Presets */}
      <div className="control-group">
        <h3>🚀 Presets</h3>
        <div className="preset-buttons">
          {Object.keys(presets).map(preset => (
            <button
              key={preset}
              className="preset-btn"
              onClick={() => applyPreset(preset)}
            >
              {preset.charAt(0).toUpperCase() + preset.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <p className="info-text">
        Changes apply instantly • All controls work in real-time
      </p>
    </div>
  );
};

export default ControlPanel;