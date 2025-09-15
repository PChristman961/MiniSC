-- Simple schema for mini spacecraft systems app
-- Run this in Supabase SQL Editor

-- Drop existing tables if they exist
DROP TABLE IF EXISTS mini_relationships;
DROP TABLE IF EXISTS mini_entities;

-- Simple entities table
CREATE TABLE mini_entities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('mission', 'requirement', 'system', 'hardware', 'test', 'risk', 'file')),
  x INTEGER DEFAULT 0,
  y INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Simple relationships table  
CREATE TABLE mini_relationships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  source_id UUID REFERENCES mini_entities(id) ON DELETE CASCADE,
  target_id UUID REFERENCES mini_entities(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('derives_from', 'implements', 'verifies', 'mitigates')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample data
INSERT INTO mini_entities (id, name, type, x, y) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'Mars Sample Return', 'mission', 100, 200),
('550e8400-e29b-41d4-a716-446655440002', 'Thrust Requirement', 'requirement', 400, 150),
('550e8400-e29b-41d4-a716-446655440003', 'Navigation Requirement', 'requirement', 400, 250),
('550e8400-e29b-41d4-a716-446655440004', 'Propulsion System', 'system', 700, 150),
('550e8400-e29b-41d4-a716-446655440005', 'Navigation System', 'system', 700, 250),
('550e8400-e29b-41d4-a716-446655440006', 'Engine Hardware', 'hardware', 1000, 120),
('550e8400-e29b-41d4-a716-446655440007', 'IMU Hardware', 'hardware', 1000, 220),
('550e8400-e29b-41d4-a716-446655440008', 'Thrust Test', 'test', 1300, 120),
('550e8400-e29b-41d4-a716-446655440009', 'Navigation Test', 'test', 1300, 220),
('550e8400-e29b-41d4-a716-446655440010', 'Engine Failure Risk', 'risk', 1000, 350),
('550e8400-e29b-41d4-a716-446655440011', 'Navigation Loss Risk', 'risk', 1000, 450),
('550e8400-e29b-41d4-a716-446655440012', 'System Requirements Document', 'file', 100, 350);

INSERT INTO mini_relationships (source_id, target_id, type) VALUES 
-- Mission derives requirements
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', 'derives_from'),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', 'derives_from'),
-- Requirements implement systems
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440004', 'implements'),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440005', 'implements'),
-- Systems implement hardware
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440006', 'implements'),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440007', 'implements'),
-- Tests verify hardware
('550e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440006', 'verifies'),
('550e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440007', 'verifies'),
-- Hardware mitigates risks
('550e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440010', 'mitigates'),
('550e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440011', 'mitigates'),
-- File derives from mission
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440012', 'derives_from');