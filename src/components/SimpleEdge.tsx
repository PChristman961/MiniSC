import { getBezierPath } from '@xyflow/react';
import { RelationshipType } from '@/lib/types';

const relationshipStyles: Record<RelationshipType, { color: string; strokeWidth: number; strokeDasharray: string }> = {
  derives_from: { color: '#3B82F6', strokeWidth: 2, strokeDasharray: 'none' },
  implements: { color: '#10B981', strokeWidth: 2, strokeDasharray: 'none' },
  verifies: { color: '#14B8A6', strokeWidth: 2, strokeDasharray: '5,5' },
  mitigates: { color: '#F59E0B', strokeWidth: 3, strokeDasharray: 'none' },
};

export function SimpleEdge({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data
}: any) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const relationshipType = (data?.relationship.type || 'implements') as RelationshipType;
  const style = relationshipStyles[relationshipType];

  return (
    <g>
      <path
        d={edgePath}
        stroke={style.color}
        strokeWidth={style.strokeWidth}
        strokeDasharray={style.strokeDasharray}
        fill="none"
        className="transition-all duration-200"
      />
      
      <defs>
        <marker
          id={`arrow-${relationshipType}`}
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <path
            d="M0,0 L0,6 L9,3 z"
            fill={style.color}
          />
        </marker>
      </defs>
      
      <path
        d={edgePath}
        stroke="transparent"
        strokeWidth={style.strokeWidth + 2}
        fill="none"
        markerEnd={`url(#arrow-${relationshipType})`}
      />
    </g>
  );
}