import React from 'react';

const ControlPanel = ({ config, updateConfig, applyTheme, applyPreset }) => {
  const themeIcons = {
    default: '🌌', space: '🚀', fire: '🔥', ocean: '🌊', 
    nebula: '✨', forest: '🌳', sunset: '🌅'
  };

  const presetIcons = {
    galaxy: '🌠', plasma: '⚡', quantum: '🔬', chaos: '🌀'
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Please select a PNG, JPG, SVG, or WebP image.');
        event.target.value = '';
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert('Please select an image smaller than 2MB.');
        event.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        updateConfig('particleImage', e.target.result);
        updateConfig('particleShape', 'image');
      };
      reader.onerror = () => {
        alert('Error loading image. Please try another file.');
        event.target.value = '';
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    updateConfig('particleImage', '');
    updateConfig('particleShape', 'circle');
    const fileInput = document.getElementById('particle-image-upload');
    if (fileInput) fileInput.value = '';
  };

  const handleShapeChange = (newShape) => {
    updateConfig('particleShape', newShape);
    if (newShape !== 'image' && config.particleShape === 'image') {
      updateConfig('particleImage', '');
      const fileInput = document.getElementById('particle-image-upload');
      if (fileInput) fileInput.value = '';
    }
  };

  const updateSystem = (systemKey, property, value) => {
    updateConfig('systems', {
      ...config.systems,
      [systemKey]: {
        ...config.systems[systemKey],
        [property]: value
      }
    });
  };

  return (
    <div className="control-panel advanced-panel">
      <div className="panel-header">
        <h1>Quantum Particle Studio</h1>
        <p>Advanced multi-system particle animation</p>
      </div>

      {/* Quick Presets */}
      <div className="control-group">
        <h3>🚀 Quick Presets</h3>
        <div className="preset-buttons">
          {Object.keys(presetIcons).map(preset => (
            <button
              key={preset}
              className="preset-btn"
              onClick={() => applyPreset(preset)}
            >
              <span style={{ marginRight: '6px', fontSize: '1.1em' }}>
                {presetIcons[preset]}
              </span>
              {preset.charAt(0).toUpperCase() + preset.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Selection */}
      <div className="control-group">
        <h3>🎨 Visual Theme</h3>
        <div className="theme-buttons">
          {Object.keys(config.themes).map(theme => (
            <button
              key={theme}
              className="theme-btn"
              onClick={() => applyTheme(theme)}
            >
              <span style={{ marginRight: '8px', fontSize: '1.1em' }}>
                {themeIcons[theme]}
              </span>
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Particle Systems */}
      <div className="control-group">
        <h3>🔬 Particle Systems</h3>
        
        {Object.keys(config.systems).map(systemKey => (
          <div key={systemKey} className="control-row system-row">
            <label>{systemKey.charAt(0).toUpperCase() + systemKey.slice(1)} System</label>
            <div className="system-controls">
              <div 
                className={`toggle-switch ${config.systems[systemKey].enabled ? 'active' : ''}`}
                onClick={() => updateSystem(systemKey, 'enabled', !config.systems[systemKey].enabled)}
              ></div>
              <input
                type="color"
                value={config.systems[systemKey].color}
                onChange={(e) => updateSystem(systemKey, 'color', e.target.value)}
                className="color-input small"
                disabled={!config.systems[systemKey].enabled}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Core Settings */}
      <div className="control-group">
        <h3>⚡ Core Engine</h3>
        
        <div className="control-row">
          <label>Total Particles</label>
          <div className="slider-container">
            <input
              type="range"
              min="10"
              max="1000"
              value={config.particleCount}
              onChange={(e) => updateConfig('particleCount', parseInt(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.particleCount}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Movement Speed</label>
          <div className="slider-container">
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={config.particleSpeed}
              onChange={(e) => updateConfig('particleSpeed', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.particleSpeed}x</span>
          </div>
        </div>

        <div className="control-row">
          <label>Particle Opacity</label>
          <div className="slider-container">
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={config.opacity}
              onChange={(e) => updateConfig('opacity', parseFloat(e.target.value))}
              className="slider"
            />
            <span className="value-display">{config.opacity}</span>
          </div>
        </div>

        <div className="control-row">
          <label>Shape Style</label>
          <select
            value={config.particleShape}
            onChange={(e) => handleShapeChange(e.target.value)}
            className="select-dropdown"
          >
            <option value="circle">● Circle</option>
            <option value="triangle">▲ Triangle</option>
            <option value="square">■ Square</option>
            <option value="polygon">⬢ Polygon</option>
            <option value="star">★ Star</option>
            <option value="heart">❤️ Heart</option>
            <option value="image">🖼️ Custom Image</option>
          </select>
        </div>

        {/* Image Upload Section */}
        {config.particleShape === 'image' && (
          <>
            <div className="control-row">
              <label>Upload Image</label>
              <div className="image-upload-container">
                <input
                  type="file"
                  accept=".png, .jpg, .jpeg, .svg, .webp"
                  onChange={handleImageUpload}
                  className="image-upload-input"
                  id="particle-image-upload"
                />
                <label htmlFor="particle-image-upload" className="image-upload-btn">
                  📁 Choose Image
                </label>
                {config.particleImage && (
                  <button
                    onClick={removeImage}
                    className="remove-image-btn"
                    title="Remove image"
                  >
                    🗑️
                  </button>
                )}
              </div>
            </div>

            {config.particleImage && (
              <div className="control-row">
                <label>Image Preview</label>
                <div className="image-preview">
                  <img 
                    src={config.particleImage} 
                    alt="Particle" 
                    className="preview-image"
                    onError={(e) => {
                      alert('Failed to load image. Please try another file.');
                      removeImage();
                    }}
                  />
                  <p className="image-info">Supports: PNG, JPG, SVG, WebP (Max: 2MB)</p>
                </div>
              </div>
            )}
          </>
        )}

        <div className="control-row">
          <label>Size Range</label>
          <div className="size-controls">
            <input
              type="number"
              min="1"
              max="50"
              step="1"
              value={config.particleSize.min}
              onChange={(e) => updateConfig('particleSize', { 
                ...config.particleSize, 
                min: parseInt(e.target.value) 
              })}
              className="size-input"
              placeholder="Min"
            />
            <input
              type="number"
              min="1"
              max="50"
              step="1"
              value={config.particleSize.max}
              onChange={(e) => updateConfig('particleSize', { 
                ...config.particleSize, 
                max: parseInt(e.target.value) 
              })}
              className="size-input"
              placeholder="Max"
            />
          </div>
        </div>
      </div>

      <p className="info-text">
        ✨ Advanced multi-system particle engine • Real-time physics • Touch support
      </p>
    </div>
  );
};

export default ControlPanel;