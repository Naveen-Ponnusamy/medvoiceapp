
import { supabase } from '@/integrations/supabase/client';

export interface CreateVisitRequest {
  audioData: string; // base64 encoded audio
  patientId: string;
  patientName?: string;
  clinician?: string;
  visitDate?: string;
  tags?: string;
  notes?: string;
  redact?: boolean;
  model?: string;
}

export interface CreateVisitResponse {
  ok: boolean;
  visit_id: string;
  patient_id: string;
  model_used: string;
  transcript: string;
}

export interface Visit {
  id: string;
  patient_id: string;
  clinician: string | null;
  visit_date: string;
  tags: string | null;
  preview: string;
  audio_path: string | null;
  created_at: string;
}

export interface ListVisitsResponse {
  ok: boolean;
  items: Visit[];
  count: number;
}

class VisitService {
  async createVisit(request: CreateVisitRequest): Promise<CreateVisitResponse> {
    const { data, error } = await supabase.functions.invoke('create-visit', {
      body: request
    });

    if (error) {
      console.error('Create visit error:', error);
      throw new Error(error.message || 'Failed to create visit');
    }

    return data;
  }

  async listVisits(params: {
    q?: string;
    patient_id?: string;
    date_from?: string;
    date_to?: string;
    limit?: number;
    offset?: number;
  } = {}): Promise<ListVisitsResponse> {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, value.toString());
      }
    });

    const { data, error } = await supabase.functions.invoke('list-visits', {
      body: {},
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (error) {
      console.error('List visits error:', error);
      throw new Error(error.message || 'Failed to fetch visits');
    }

    return data;
  }

  async healthCheck(): Promise<{ ok: boolean; time: string; service: string }> {
    const { data, error } = await supabase.functions.invoke('health', {
      body: {}
    });

    if (error) {
      console.error('Health check error:', error);
      throw new Error(error.message || 'Health check failed');
    }

    return data;
  }
}

export const visitService = new VisitService();
