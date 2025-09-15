export type EntityType = 'mission' | 'requirement' | 'system' | 'hardware' | 'test' | 'risk' | 'file';
export type RelationshipType = 'derives_from' | 'implements' | 'verifies' | 'mitigates';

export interface Entity {
  id: string;
  name: string;
  type: EntityType;
  x?: number;
  y?: number;
}

export interface Relationship {
  id: string;
  source_id: string;
  target_id: string;
  type: RelationshipType;
}

export interface NodeData extends Record<string, unknown> {
  entity: Entity;
  isHighlighted?: boolean;
  isFaded?: boolean;
}

export interface EdgeData extends Record<string, unknown> {
  relationship: Relationship;
  isHighlighted?: boolean;
}