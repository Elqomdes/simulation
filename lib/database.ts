import { supabase, postgresConnectionString } from './supabase';

// Simülasyon sonuçlarını kaydetme
export interface SimulationResult {
  id?: string;
  user_id?: string;
  questions: any[];
  config: any;
  results: any[];
  created_at?: string;
}

// Simülasyon sonuçlarını Supabase'e kaydet
export async function saveSimulationResult(data: SimulationResult) {
  try {
    const { data: result, error } = await supabase
      .from('simulation_results')
      .insert([data])
      .select()
      .single();

    if (error) throw error;
    return result;
  } catch (error) {
    console.error('Simülasyon sonucu kaydedilemedi:', error);
    throw error;
  }
}

// Simülasyon sonuçlarını getir
export async function getSimulationResults(userId?: string) {
  try {
    let query = supabase
      .from('simulation_results')
      .select('*')
      .order('created_at', { ascending: false });

    if (userId) {
      query = query.eq('user_id', userId);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Simülasyon sonuçları getirilemedi:', error);
    throw error;
  }
}

// Simülasyon sonucunu sil
export async function deleteSimulationResult(id: string) {
  try {
    const { error } = await supabase
      .from('simulation_results')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Simülasyon sonucu silinemedi:', error);
    throw error;
  }
}

