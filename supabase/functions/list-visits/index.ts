
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get user from JWT token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid authorization token' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse query parameters
    const url = new URL(req.url);
    const query = url.searchParams.get('q');
    const patientId = url.searchParams.get('patient_id');
    const dateFrom = url.searchParams.get('date_from');
    const dateTo = url.searchParams.get('date_to');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const offset = parseInt(url.searchParams.get('offset') || '0');

    // Build query
    let queryBuilder = supabase
      .from('visits')
      .select(`
        id,
        patient_id,
        clinician,
        visit_date,
        tags,
        transcript,
        audio_path,
        created_at
      `)
      .eq('user_id', user.id)
      .order('visit_date', { ascending: false })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    // Add filters
    if (query) {
      queryBuilder = queryBuilder.or(`transcript.ilike.%${query}%,notes.ilike.%${query}%,tags.ilike.%${query}%`);
    }

    if (patientId) {
      queryBuilder = queryBuilder.eq('patient_id', patientId);
    }

    if (dateFrom) {
      queryBuilder = queryBuilder.gte('visit_date', dateFrom);
    }

    if (dateTo) {
      queryBuilder = queryBuilder.lte('visit_date', dateTo);
    }

    const { data: visits, error } = await queryBuilder;

    if (error) {
      console.error('Error fetching visits:', error);
      throw error;
    }

    // Format results with transcript preview
    const items = visits?.map(visit => ({
      id: visit.id,
      patient_id: visit.patient_id,
      clinician: visit.clinician,
      visit_date: visit.visit_date,
      tags: visit.tags,
      preview: visit.transcript 
        ? (visit.transcript.length > 160 
           ? visit.transcript.substring(0, 160) + '…'
           : visit.transcript)
        : '',
      audio_path: visit.audio_path,
      created_at: visit.created_at
    })) || [];

    return new Response(
      JSON.stringify({
        ok: true,
        items,
        count: items.length
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in list-visits function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
