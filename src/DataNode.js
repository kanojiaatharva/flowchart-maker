import React, { useState, useCallback } from 'react';
import { Handle } from 'reactflow';

export default function DataNode({ id, data }) {
    const [label, setLabel] = useState(data.label);
  
    const onChange = useCallback((evt) => {
      data.label = evt.target.value;
      setLabel(evt.target.value);
    }, [data]);
  
    return (
      <div style={{
          background: data.color || '#fff', 
          border: '1px solid #777', 
          padding: '10px 20px', 
          transform: 'skewX(-20deg)',
          minWidth: '150px',
          textAlign: 'center',
          fontWeight: data.fontWeight || 'normal'
      }}>
        <Handle type="target" position="top" style={{ transform: 'skewX(20deg)', background: '#555' }} />
        <div style={{ transform: 'skewX(20deg)' }}>
            <input 
                value={label} 
                onChange={onChange} 
                style={{ 
                    border: 'none', 
                    width: '100%', 
                    textAlign: 'center',
                    fontSize: '14px',
                    background: 'transparent',
                    fontWeight: 'inherit'
                }} 
            />
        </div>
        <Handle type="source" position="bottom" style={{ transform: 'skewX(20deg)', background: '#555' }} />
      </div>
    );
}