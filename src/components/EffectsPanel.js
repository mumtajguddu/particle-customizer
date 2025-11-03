import React from 'react';

const EffectsPanel = ({ config, updateConfig }) => {
  return (
    <div className="effects-panel">
      <div className="panel-header">
        <h3>🎭 Advanced Effects</h3>
      </div>

      {/* Physics Settings */}
      <div className="control-group">
        <h4>🔧 Physics Engine</h4>
        
        <div className="control-row">
          <label>Gravity</label>
          <div className="slider-container">
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.01"
              value={config.gravity}
              onChange={(e) => updateConfig('gravity', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.gravity.toFixed(2)}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Friction</label>
          <div className="slider-container">
            <input
              type="range"
              min="0.8"
              max="1"
              step="0.01"
              value={config.friction}
              onChange={(e) => updateConfig('friction', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.friction.toFixed(2)}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Repulsion Force</label>
          <div className="slider-container">
            <input
              type="range"
              min="0"
              max="5"
              step="0.1"
              value={config.repulsionForce}
              onChange={(e) => updateConfig('repulsionForce', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.repulsionForce.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Visual Effects */}
      <div className="control-group">
        <h4>✨ Visual Effects</h4>
        
        <div className="control-row">
          <label>Particle Glow</label>
          <div 
            className={`toggle-switch ${config.glow ? 'active' : ''}`}
            onClick={() => updateConfig('glow', !config.glow)}
          ></div>
        </div>

        <div className="control-row">
          <label>Motion Trails</label>
          <div 
            className={`toggle-switch ${config.trail ? 'active' : ''}`}
            onClick={() => updateConfig('trail', !config.trail)}
          ></div>
        </div>

        <div className="control-row">
          <label>Bloom Effect</label>
          <div 
            className={`toggle-switch ${config.bloom ? 'active' : ''}`}
            onClick={() => updateConfig('bloom', !config.bloom)}
          ></div>
        </div>
      </div>

      {/* Advanced Effects */}
      <div className="control-group">
        <h4>🌀 Advanced Effects</h4>
        
        <div className="control-row">
          <label>Wave Motion</label>
          <div 
            className={`toggle-switch ${config.waveEffect ? 'active' : ''}`}
            onClick={() => updateConfig('waveEffect', !config.waveEffect)}
          ></div>
        </div>

        <div className="control-row">
          <label>Vortex Field</label>
          <div 
            className={`toggle-switch ${config.vortexEffect ? 'active' : ''}`}
            onClick={() => updateConfig('vortexEffect', !config.vortexEffect)}
          ></div>
        </div>

        <div className="control-row">
          <label>Magnetic Field</label>
          <div 
            className={`toggle-switch ${config.magneticField ? 'active' : ''}`}
            onClick={() => updateConfig('magneticField', !config.magneticField)}
          ></div>
        </div>

        <div className="control-row">
          <label>Random Explosions</label>
          <div 
            className={`toggle-switch ${config.explosionEffect ? 'active' : ''}`}
            onClick={() => updateConfig('explosionEffect', !config.explosionEffect)}
          ></div>
        </div>
      </div>

      {/* Interaction Settings */}
      <div className="control-group">
        <h4>🎯 Interaction</h4>
        
        <div className="control-row">
          <label>Mouse Interaction</label>
          <div 
            className={`toggle-switch ${config.interactivity ? 'active' : ''}`}
            onClick={() => updateConfig('interactivity', !config.interactivity)}
          ></div>
        </div>

        <div className="control-row">
          <label>Mouse Force</label>
          <div className="slider-container">
            <input
              type="range"
              min="10"
              max="200"
              step="10"
              value={config.mouseForce}
              onChange={(e) => updateConfig('mouseForce', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.mouseForce}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Touch Force</label>
          <div className="slider-container">
            <input
              type="range"
              min="10"
              max="100"
              step="10"
              value={config.touchForce}
              onChange={(e) => updateConfig('touchForce', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.touchForce}</span>
          </div>
        </div>
      </div>

      {/* Connection Settings */}
      <div className="control-group">
        <h4>🔗 Connections</h4>
        
        <div className="control-row">
          <label>Enable Connections</label>
          <div 
            className={`toggle-switch ${config.connectParticles ? 'active' : ''}`}
            onClick={() => updateConfig('connectParticles', !config.connectParticles)}
          ></div>
        </div>

        <div className="control-row">
          <label>Connection Range</label>
          <div className="slider-container">
            <input
              type="range"
              min="50"
              max="500"
              value={config.connectionDistance}
              onChange={(e) => updateConfig('connectionDistance', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.connectionDistance}px</span>
          </div>
        </div>

        <div className="control-row">
          <label>Line Color</label>
          <input
            type="color"
            value={config.connectionColor}
            onChange={(e) => updateConfig('connectionColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="control-row">
          <label>Line Thickness</label>
          <div className="slider-container">
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={config.connectionWidth}
              onChange={(e) => updateConfig('connectionWidth', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.connectionWidth}px</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EffectsPanel;