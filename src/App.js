// src/App.js
import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
} from 'reactflow';
import { toPng } from 'html-to-image'; // <-- IMPORT EXPORT LIBRARY
import Sidebar from './Sidebar';
import ContextMenu from './ContextMenu';

// Import all our custom node types
import ProcessNode from './ProcessNode';
import DecisionNode from './DecisionNode';
import DataNode from './DataNode';
import StartEndNode from './StartEndNode';

import 'reactflow/dist/style.css';

let id = 0;
const getId = () => `dndnode_${id++}`;

// Register all custom node types
const nodeTypes = {
  process: ProcessNode,
  decision: DecisionNode,
  data: DataNode,
  startend: StartEndNode,
};

const DnDFlow = () => {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { project } = useReactFlow();
  
  // State for the context menu
  const [contextMenu, setContextMenu] = useState(null);
  // State for export loading
  const [isExporting, setIsExporting] = useState(false);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (typeof type === 'undefined' || !type) return;

      const position = project({
        x: event.clientX - reactFlowWrapper.current.getBoundingClientRect().left,
        y: event.clientY - reactFlowWrapper.current.getBoundingClientRect().top,
      });
      
      const newNode = {
        id: getId(),
        type,
        position,
        data: { 
            label: `${type} node`, 
            color: '#ffffff',
            fontWeight: 'normal'
        },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [project, setNodes]
  );
  
  const onSave = useCallback(() => {
    const flow = { nodes, edges };
    localStorage.setItem('flowchart-data', JSON.stringify(flow));
    alert('Flowchart saved!');
  }, [nodes, edges]);

  const onRestore = useCallback(() => {
    const restoreFlow = () => {
      const flow = JSON.parse(localStorage.getItem('flowchart-data'));
      if (flow) {
        setNodes(flow.nodes || []);
        setEdges(flow.edges || []);
      }
    };
    restoreFlow();
  }, [setNodes, setEdges]);

  // NEW: Export function
  const onExport = useCallback(async () => {
    if (reactFlowWrapper.current === null) {
      return;
    }

    setIsExporting(true);
    try {
      // We filter out the minimap and controls for a clean export
      const dataUrl = await toPng(reactFlowWrapper.current, {
        filter: (node) => {
          // We don't want to capture the minimap and controls
          const excludeClasses = ['react-flow__minimap', 'react-flow__controls'];
          return !excludeClasses.some((classname) => node.classList?.contains(classname));
        },
      });

      // Create a link element and trigger the download
      const link = document.createElement('a');
      link.download = 'flowchart.png';
      link.href = dataUrl;
      link.click();

    } catch (err) {
      console.error('Failed to export image', err);
    } finally {
      setIsExporting(false);
    }
  }, []);

  const onPaneClick = useCallback(() => setContextMenu(null), []);

  const onNodeContextMenu = useCallback((event, node) => {
    event.preventDefault();
    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      nodeId: node.id,
    });
  }, []);

  const onNodeColorChange = useCallback((nodeId, color) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, color } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const onNodeBoldToggle = useCallback((nodeId) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { 
            ...node, 
            data: { 
              ...node.data, 
              fontWeight: node.data.fontWeight === 'bold' ? 'normal' : 'bold' 
            } 
          };
        }
        return node;
      })
    );
  }, [setNodes]);

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh' }}>
      <Sidebar />
      <div ref={reactFlowWrapper} style={{ flexGrow: 1, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 10, right: 10, zIndex: 10 }}>
            <button onClick={onSave} style={{ marginRight: '5px' }}>Save</button>
            <button onClick={onRestore} style={{ marginRight: '5px' }}>Restore</button>
            {/* NEW: Export Button */}
            <button onClick={onExport} disabled={isExporting}>
                {isExporting ? 'Exporting...' : 'Export Image'}
            </button>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onPaneClick={onPaneClick}
          onNodeContextMenu={onNodeContextMenu}
          fitView
          deleteKeyCode={['Delete', 'Backspace']}
        >
          <Controls />
          <MiniMap />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>
        {contextMenu && (
          <ContextMenu
            contextMenu={contextMenu}
            onClose={() => setContextMenu(null)}
            onColorChange={onNodeColorChange}
            onBoldToggle={onNodeBoldToggle}
            nodes={nodes}
          />
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ReactFlowProvider>
      <DnDFlow />
    </ReactFlowProvider>
  );
}