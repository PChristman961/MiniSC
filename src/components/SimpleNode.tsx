import { Handle, Position } from '@xyflow/react';
import { EntityType } from '@/lib/types';

const entityColors: Record<EntityType, string> = {
  mission: '#3B82F6',      // Blue
  requirement: '#EF4444',  // Red
  system: '#F59E0B',       // Amber
  hardware: '#6366F1',     // Indigo
  test: '#14B8A6',         // Teal
  risk: '#DC2626',         // Red-600
  file: '#10B981'          // Emerald
};

export function SimpleNode({ data }: any) {
  const { entity, isHighlighted, isFaded } = data;
  console.log('SimpleNode rendering:', entity.name, entity.type);
  const color = entityColors[entity.type as EntityType];
  
  return (
    <div 
      className={`
        min-w-[140px] max-w-[200px] bg-white border-2 rounded-lg shadow-sm p-3 
        transition-all duration-200
        ${isHighlighted ? 'border-yellow-400 shadow-lg bg-yellow-50' : 'border-gray-300'}
        ${isFaded ? 'opacity-30' : 'opacity-100'}
      `}
      style={{ borderLeftColor: color, borderLeftWidth: '4px' }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-gray-400 border-2 border-white rounded-full"
      />
      
      <div className="text-xs font-medium text-gray-600 uppercase mb-1">
        {entity.type}
      </div>
      
      <div className="font-semibold text-sm text-gray-900 leading-tight">
        {entity.name}
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-gray-400 border-2 border-white rounded-full"
      />
    </div>
  );
}