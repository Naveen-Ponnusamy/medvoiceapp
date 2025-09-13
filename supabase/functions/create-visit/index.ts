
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

// Redaction patterns
const PHONE_REGEX = /\b(?:\+?\d{1,3}[-.\s]?)?(?:\d{3,5}[-.\s]?){2,4}\b/g;
const EMAIL_REGEX = /\b[\w\.-]+@[\w\.-]+\.\w{2,}\b/gi;
const ID_REGEX = /\b[A-Z]{2,5}\d{4,10}\b/g;

function redactText(text: string): string {
  return text
    .replace(PHONE_REGEX, '[PHONE]')
    .replace(EMAIL_REGEX, '[EMAIL]')
    .replace(ID_REGEX, '[ID]');
}

async function transcribeAudio(audioBlob: Blob): Promise<string> {
  const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
  if (!openaiApiKey) {
    throw new Error('OpenAI API key not configured');
  }

  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-1');
  formData.append('language', 'en');

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${openaiApiKey}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI transcription failed: ${errorText}`);
  }

  const result = await response.json();
  return result.text || '';
}

async function upsertPatient(patientId: string, patientName: string, userId: string) {
  const { data: existingPatient } = await supabase
    .from('patients')
    .select('patient_id')
    .eq('patient_id', patientId)
    .eq('user_id', userId)
    .single();

  if (!existingPatient) {
    const { error } = await supabase
      .from('patients')
      .insert({
        patient_id: patientId,
        name: patientName || '',
        user_id: userId
      });
    
    if (error) {
      console.error('Error inserting patient:', error);
      throw error;
    }
  } else if (patientName) {
    const { error } = await supabase
      .from('patients')
      .update({ name: patientName })
      .eq('patient_id', patientId)
      .eq('user_id', userId);
    
    if (error) {
      console.error('Error updating patient:', error);
      throw error;
    }
  }
}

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

    const requestData = await req.json();
    const {
      audioData,
      patientId,
      patientName = '',
      clinician = '',
      visitDate,
      tags = '',
      notes = '',
      redact = true,
      model = 'whisper-1'
    } = requestData;

    if (!audioData || !patientId) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: audioData and patientId' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Convert base64 audio to blob
    const audioBytes = Uint8Array.from(atob(audioData), c => c.charCodeAt(0));
    const audioBlob = new Blob([audioBytes], { type: 'audio/webm' });

    // Transcribe audio
    console.log('Starting transcription...');
    let transcript = await transcribeAudio(audioBlob);
    console.log('Transcription completed:', transcript.length, 'characters');

    // Apply redaction if requested
    if (redact) {
      transcript = redactText(transcript);
    }

    // Upsert patient
    await upsertPatient(patientId, patientName, user.id);

    // Save visit
    const visitRecord = {
      patient_id: patientId,
      clinician,
      visit_date: visitDate || new Date().toISOString().split('T')[0],
      tags,
      notes,
      transcript,
      model_used: `openai:${model}`,
      duration_sec: null, // Could be calculated from audio if needed
      audio_path: null, // Could store in Supabase Storage if needed
      user_id: user.id
    };

    const { data: visit, error: visitError } = await supabase
      .from('visits')
      .insert(visitRecord)
      .select()
      .single();

    if (visitError) {
      console.error('Error saving visit:', visitError);
      throw visitError;
    }

    return new Response(
      JSON.stringify({
        ok: true,
        visit_id: visit.id,
        patient_id: patientId,
        model_used: visitRecord.model_used,
        transcript: transcript
      }),
      {
        status: 201,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in create-visit function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
