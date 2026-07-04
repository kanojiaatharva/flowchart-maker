import React, { useState, useCallback } from 'react';
import { Handle } from 'reactflow';

export default function DecisionNode({ id, data }) {
    const [label, setLabel] = useState(data.label);
  
    const onChange = useCallback((evt) => {
      data.label = evt.target.value;
      setLabel(evt.target.value);
    }, [data]);
  
    return (
      <div style={{ position: 'relative' }}>
        <svg width="150" height="100" style={{ overflow: 'visible' }}>
          <path
            d="M 75 0 L 150 50 L 75 100 L 0 50 Z"
            fill={data.color || '#fff'}
            stroke="#777"
            strokeWidth="2"
          />
          <foreignObject x="25" y="35" width="100" height="30" style={{ textAlign: 'center' }}>
            <input 
                value={label} 
                onChange={onChange} 
                style={{ 
                    border: 'none', 
                    width: '100%', 
                    textAlign: 'center',
                    fontSize: '14px',
                    background: 'transparent',
                    fontWeight: data.fontWeight || 'normal'
                }} 
            />
          </foreignObject>
        </svg>
        <Handle type="target" position="top" style={{ left: '50%', transform: 'translateX(-50%)', background: '#555' }} />
        <Handle type="source" position="bottom" style={{ left: '50%', transform: 'translateX(-50%)', background: '#555' }} />
      </div>
    );
}