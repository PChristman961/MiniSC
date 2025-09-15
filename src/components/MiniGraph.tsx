"use client";

import React, { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Connection,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
} from "@xyflow/react";

import { SimpleNode } from "./SimpleNode";
import { SimpleEdge } from "./SimpleEdge";
import { useGraphData } from "@/hooks/useGraphData";

const nodeTypes = {
  simple: SimpleNode,
};

const edgeTypes = {
  simple: SimpleEdge,
};

export function MiniGraph() {
  const {
    nodes,
    edges,
    loading,
    highlightConnections,
    highlightTraceability,
    clearHighlight,
    addRelationship,
  } = useGraphData();

  const [nodesState, setNodes, onNodesChange] = useNodesState(nodes);
  const [edgesState, setEdges, onEdgesChange] = useEdgesState(edges);

  React.useEffect(() => {
    console.log('MiniGraph - updating nodes:', nodes.length, nodes);
    setNodes(nodes);
  }, [nodes, setNodes]);

  React.useEffect(() => {
    console.log('MiniGraph - updating edges:', edges.length, edges);
    setEdges(edges);
  }, [edges, setEdges]);

  const onConnect = useCallback(
    async (params: Connection) => {
      if (params.source && params.target) {
        await addRelationship(params.source, params.target, "implements");
        const newEdge = {
          id: `${params.source}-${params.target}`,
          source: params.source!,
          target: params.target!,
          type: "simple" as const,
          data: {
            relationship: {
              id: `temp-${Date.now()}`,
              source_id: params.source,
              target_id: params.target,
              type: "implements" as const,
            },
          },
        };
        setEdges((eds) => addEdge(newEdge as any, eds));
      }
    },
    [addRelationship, setEdges]
  );

  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: any) => {
      if (event.shiftKey) {
        highlightTraceability(node.id, "both");
      } else if (event.altKey) {
        highlightConnections(node.id);
      } else {
        clearHighlight();
      }
    },
    [highlightConnections, highlightTraceability, clearHighlight]
  );

  const onPaneClick = useCallback(() => {
    clearHighlight();
  }, [clearHighlight]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-lg text-gray-600">
          Loading spacecraft systems...
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen">
      <ReactFlow
        nodes={nodesState}
        edges={edgesState}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        minZoom={0.2}
        maxZoom={2}
        fitView
        snapToGrid
        snapGrid={[20, 20]}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls />
        <MiniMap nodeStrokeWidth={3} />
      </ReactFlow>

      <div className="absolute top-4 left-4 bg-white border border-gray-200 rounded-lg shadow-sm p-4 max-w-xs">
        <h3 className="font-semibold text-sm mb-2">Interactions</h3>
        <div className="text-xs text-gray-600 space-y-1">
          <div>• Click: Clear highlighting</div>
          <div>• Alt+Click: Show connections</div>
          <div>• Shift+Click: Show traceability</div>
          <div>• Drag: Connect entities</div>
        </div>
      </div>
    </div>
  );
}
