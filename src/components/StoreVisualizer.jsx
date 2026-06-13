import React from 'react';
import { useSelector } from 'react-redux';

export default function StoreVisualizer() {
  const state = useSelector((state) => state);

  return (
    <div className="card-container visualizer-container">
      <div className="card-header">
        <span className="card-badge badge-accent">Redux DevTools</span>
        <h3>Live Redux State Visualizer</h3>
        <p>Real-time view of the store tree. Observe transitions as you interact.</p>
      </div>
      
      <div className="visualizer-content">
        <pre>
          <code className="json-output">
            {JSON.stringify(state, null, 2)}
          </code>
        </pre>
      </div>

      <div className="visualizer-footer">
        <span className="visualizer-status-dot"></span>
        Subscribed to Redux Store
      </div>
    </div>
  );
}
