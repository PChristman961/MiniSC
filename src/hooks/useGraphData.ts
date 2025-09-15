import { useState, useEffect, useCallback, useMemo } from 'react';
import { Node, Edge } from '@xyflow/react';
import { Entity, Relationship, NodeData, EdgeData } from '@/lib/types';
import { getEntities, getRelationships, createRelationship } from '@/lib/supabase';

export function useGraphData() {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [highlightedNodeIds, setHighlightedNodeIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [entitiesData, relationshipsData] = await Promise.all([
          getEntities(),
          getRelationships()
        ]);
        console.log('Loaded entities:', entitiesData.length, entitiesData);
        console.log('Loaded relationships:', relationshipsData.length, relationshipsData);
        setEntities(entitiesData);
        setRelationships(relationshipsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const nodes = useMemo<Node<NodeData>[]>(() => {
    console.log('Computing nodes from entities:', entities.length);
    const hasHighlightedNodes = highlightedNodeIds.length > 0;

    return entities.map(entity => {
      const isHighlighted = highlightedNodeIds.includes(entity.id);
      const isFaded = hasHighlightedNodes && !isHighlighted;

      console.log('Creating node:', entity.id, entity.name, 'at position:', entity.x, entity.y);

      return {
        id: entity.id,
        type: 'simple',
        position: { x: entity.x || 0, y: entity.y || 0 },
        data: {
          entity,
          isHighlighted,
          isFaded
        }
      };
    });
  }, [entities, highlightedNodeIds]);

  const edges = useMemo<Edge<EdgeData>[]>(() => {
    console.log('Computing edges from relationships:', relationships.length);
    return relationships.map(relationship => ({
      id: relationship.id,
      source: relationship.source_id,
      target: relationship.target_id,
      type: 'simple',
      data: {
        relationship
      }
    }));
  }, [relationships]);

  const highlightConnections = useCallback((nodeId: string) => {
    const connectedIds = new Set([nodeId]);
    
    relationships.forEach(rel => {
      if (rel.source_id === nodeId || rel.target_id === nodeId) {
        connectedIds.add(rel.source_id);
        connectedIds.add(rel.target_id);
      }
    });
    
    setHighlightedNodeIds(Array.from(connectedIds));
  }, [relationships]);

  const highlightTraceability = useCallback((nodeId: string, direction: 'upstream' | 'downstream' | 'both' = 'both') => {
    const visited = new Set<string>();
    const path = new Set([nodeId]);

    const traverse = (currentId: string, depth = 0) => {
      if (depth >= 3 || visited.has(currentId)) return;
      visited.add(currentId);

      relationships.forEach(rel => {
        let shouldTraverse = false;
        let nextNodeId = '';

        if ((direction === 'downstream' || direction === 'both') && rel.source_id === currentId) {
          shouldTraverse = true;
          nextNodeId = rel.target_id;
        } else if ((direction === 'upstream' || direction === 'both') && rel.target_id === currentId) {
          shouldTraverse = true;
          nextNodeId = rel.source_id;
        }

        if (shouldTraverse && !visited.has(nextNodeId)) {
          path.add(nextNodeId);
          traverse(nextNodeId, depth + 1);
        }
      });
    };

    traverse(nodeId);
    setHighlightedNodeIds(Array.from(path));
  }, [relationships]);

  const clearHighlight = useCallback(() => {
    setHighlightedNodeIds([]);
  }, []);

  const addRelationship = useCallback(async (sourceId: string, targetId: string, type: Relationship['type']) => {
    const newRel = await createRelationship({
      source_id: sourceId,
      target_id: targetId,
      type
    });
    
    if (newRel) {
      setRelationships(prev => [...prev, newRel]);
    }
  }, []);

  return {
    nodes,
    edges,
    loading,
    highlightConnections,
    highlightTraceability,
    clearHighlight,
    addRelationship
  };
}