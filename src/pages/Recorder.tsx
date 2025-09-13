
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useMediaRecorder } from '@/hooks/useMediaRecorder';
import RecordingButton from '@/components/RecordingButton';
import TranscriptionDisplay from '@/components/TranscriptionDisplay';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Mic } from 'lucide-react';
import AuthButton from '@/components/AuthButton';
import { visitService } from '@/services/visitService';

const Recorder = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [patientId, setPatientId] = useState('');
  const [patientName, setPatientName] = useState('');
  const [clinician, setClinician] = useState('');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState('');
  const [saving, setSaving] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [isTranscribing, setIsTranscribing] = useState(false);

  const {
    isRecording,
    isPlaying,
    hasRecording,
    startRecording,
    stopRecording,
    playPause,
    clearRecording,
    audioBlob,
    recordingDuration
  } = useMediaRecorder();

  // Redirect to auth if not authenticated
  if (!authLoading && !user) {
    navigate('/auth');
    return null;
  }

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Remove the data:audio/webm;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleStopRecording = async () => {
    stopRecording();
    
    if (!audioBlob) return;

    // Start transcription process
    setIsTranscribing(true);
    try {
      console.log('Starting transcription...');
      const audioData = await blobToBase64(audioBlob);
      
      // Create a temporary visit to get transcription
      const result = await visitService.createVisit({
        audioData,
        patientId: patientId || 'temp',
        patientName,
        clinician,
        visitDate: new Date().toISOString().split('T')[0],
        tags,
        notes,
        redact: true,
        model: 'whisper-1'
      });

      console.log('Transcription received:', result.transcript);
      setTranscription(result.transcript);
      
      toast({
        title: "Transcription Complete",
        description: "Audio has been transcribed successfully.",
      });
      
    } catch (error) {
      console.error('Transcription error:', error);
      toast({
        title: "Transcription Failed",
        description: error instanceof Error ? error.message : "Failed to transcribe audio.",
        variant: "destructive"
      });
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleSaveRecording = async () => {
    console.log('Save recording called, hasRecording:', hasRecording, 'audioBlob size:', audioBlob?.size);
    
    if (!hasRecording || !audioBlob) {
      toast({
        title: "No Recording",
        description: "Please record audio before saving",
        variant: "destructive"
      });
      return;
    }

    if (!patientId.trim()) {
      toast({
        title: "Missing Patient ID",
        description: "Please enter a patient ID",
        variant: "destructive"
      });
      return;
    }

    setSaving(true);
    try {
      console.log('Converting audio blob to base64...');
      const audioData = await blobToBase64(audioBlob);
      
      console.log('Saving recording...', {
        patientId,
        patientName,
        clinician,
        notes,
        tags,
        audioBlobSize: audioBlob.size,
        audioDataLength: audioData.length
      });
      
      const result = await visitService.createVisit({
        audioData,
        patientId,
        patientName,
        clinician,
        visitDate: new Date().toISOString().split('T')[0],
        tags,
        notes,
        redact: true,
        model: 'whisper-1'
      });

      console.log('Visit created successfully:', result);
      
      toast({
        title: "Recording Saved Successfully!",
        description: `Visit recorded for patient ${patientId}. Transcript generated with ${Math.round(audioBlob.size / 1024)}KB audio.`,
      });
      
      // Clear form after successful save
      setPatientId('');
      setPatientName('');
      setClinician('');
      setNotes('');
      setTags('');
      setTranscription('');
      clearRecording();
      
    } catch (error) {
      console.error('Save error:', error);
      toast({
        title: "Save Failed",
        description: error instanceof Error ? error.message : "Failed to save recording. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEditTranscription = (newText: string) => {
    setTranscription(newText);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto"></div>
          <p className="text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 border-gray-600 hover:bg-gray-800 text-gray-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Button>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Mic className="w-5 h-5 text-blue-400" />
              </div>
              <h1 className="text-xl font-bold text-white">Voice Recorder</h1>
            </div>
          </div>
          <AuthButton />
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Visit Details Form - Now First */}
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Visit Details</CardTitle>
            <CardDescription className="text-gray-300">
              Enter patient information and visit notes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Patient ID *</label>
                <Input
                  placeholder="Enter patient ID"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Patient Name</label>
                <Input
                  placeholder="Enter patient name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Clinician</label>
                <Input
                  placeholder="Enter clinician name"
                  value={clinician}
                  onChange={(e) => setClinician(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Tags</label>
                <Input
                  placeholder="e.g., consultation, follow-up"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Notes</label>
              <Textarea
                placeholder="Additional visit notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Recording Section - Now Second */}
        <Card className="bg-gray-900/50 border-gray-700 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-white text-2xl">Record Patient Visit</CardTitle>
            <CardDescription className="text-gray-300">
              Record your patient consultation and add visit details
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center py-8">
            <RecordingButton
              onStartRecording={startRecording}
              onStopRecording={handleStopRecording}
              onPlayPause={playPause}
              onSaveRecording={handleSaveRecording}
              onClearRecording={() => {
                clearRecording();
                setTranscription('');
              }}
              isRecording={isRecording}
              isPlaying={isPlaying}
              hasRecording={hasRecording}
              recordingDuration={recordingDuration}
              isSaving={saving}
            />
          </CardContent>
        </Card>

        {/* Transcription Section - Shows after recording */}
        {(transcription || isTranscribing) && (
          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Transcription</CardTitle>
              <CardDescription className="text-gray-300">
                AI-generated transcription using OpenAI Whisper
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TranscriptionDisplay
                transcription={transcription}
                isLoading={isTranscribing}
                onEdit={handleEditTranscription}
              />
            </CardContent>
          </Card>
        )}

        {/* Save Button at Bottom */}
        {hasRecording && !isRecording && (
          <div className="flex justify-center">
            <Button
              onClick={handleSaveRecording}
              disabled={saving || !patientId.trim()}
              className="w-full max-w-md bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-400 text-white flex items-center justify-center space-x-2 py-4 text-lg shadow-lg shadow-blue-500/20"
            >
              <span>{saving ? 'Saving Visit...' : 'Save Visit'}</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recorder;
