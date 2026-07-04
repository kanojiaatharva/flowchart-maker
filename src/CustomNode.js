import React, { useState, useCallback } from 'react';
import { Handle } from 'reactflow';

export default function CustomNode({ id, data }) {
  const [label, setLabel] = useState(data.label);

  // This callback updates the node's data in the main flow state
  const onChange = useCallback((evt) => {
    const newLabel = evt.target.value;
    setLabel(newLabel);
    data.label = newLabel; 
  }, [data]);

  return (
    <div style={{
        background: '#fff', 
        border: '1px solid #777', 
        padding: 10, 
        borderRadius: 5,
        minWidth: '150px',
        textAlign: 'center'
    }}>
      {/* Handle for incoming connections */}
      <Handle type="target" position="top" style={{ background: '#555' }} />
      
      <div>
        <input 
            value={label} 
            onChange={onChange} 
            style={{ 
                border: 'none', 
                width: '100%', 
                textAlign: 'center',
                fontSize: '14px'
            }} 
        />
      </div>
      
      {/* Handle for outgoing connections */}
      <Handle type="source" position="bottom" style={{ background: '#555' }} />
    </div>
  );
}