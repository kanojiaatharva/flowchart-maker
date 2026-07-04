import React from 'react';

export default function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside style={{ 
        borderRight: '1px solid #ddd', 
        padding: '10px', 
        width: '200px',
        background: '#f9f9f9',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    }}>
      <div className="description" style={{ marginBottom: '10px', fontWeight: 'bold' }}>Drag a node to the canvas</div>
      
      <div draggable onDragStart={(event) => onDragStart(event, 'startend')} style={nodeStyle('#4CAF50', 'Start/End')}>
        Start/End
      </div>
      
      <div draggable onDragStart={(event) => onDragStart(event, 'process')} style={nodeStyle('#2196F3', 'Process')}>
        Process
      </div>
      
      <div draggable onDragStart={(event) => onDragStart(event, 'decision')} style={nodeStyle('#FF9800', 'Decision')}>
        Decision
      </div>
      
      <div draggable onDragStart={(event) => onDragStart(event, 'data')} style={nodeStyle('#9C27B0', 'Data')}>
        Data
      </div>
    </aside>
  );
}

// Helper for consistent styling
const nodeStyle = (color, text) => ({
    padding: '10px',
    border: `2px solid ${color}`,
    borderRadius: '5px',
    cursor: 'grab',
    background: '#fff',
    textAlign: 'center',
    color: color,
    fontWeight: 'bold'
});