import { createClient } from "@supabase/supabase-js";
import { Entity, Relationship } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_API_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getEntities(): Promise<Entity[]> {
  const { data, error } = await supabase.from("mini_entities").select("*");

  if (error) {
    console.error("Error fetching entities:", error);
    return [];
  }

  return data || [];
}

export async function getRelationships(): Promise<Relationship[]> {
  const { data, error } = await supabase.from("mini_relationships").select("*");

  if (error) {
    console.error("Error fetching relationships:", error);
    return [];
  }

  return data || [];
}

export async function createRelationship(
  relationship: Omit<Relationship, "id">
): Promise<Relationship | null> {
  const { data, error } = await supabase
    .from("mini_relationships")
    .insert([relationship])
    .select()
    .single();

  if (error) {
    console.error("Error creating relationship:", error);
    return null;
  }

  return data;
}
