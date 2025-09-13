import { useState, useRef, useCallback, useEffect } from 'react';

interface UseMediaRecorderReturn {
  isRecording: boolean;
  isPlaying: boolean;
  hasRecording: boolean;
  audioUrl: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  playPause: () => void;
  clearRecording: () => void;
  audioBlob: Blob | null;
  recordingDuration: number;
}

export const useMediaRecorder = (): UseMediaRecorderReturn => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const audioChunksRef = useRef<Blob[]>([]);

  // Cleanup function
  const cleanup = useCallback(() => {
    console.log('Cleanup called');
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        console.log(`Stopping ${track.kind} track`);
        track.stop();
      });
      streamRef.current = null;
    }
    
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const startRecording = useCallback(async () => {
    console.log('Starting recording...');
    
    if (isRecording) {
      console.log('Already recording, ignoring start request');
      return;
    }
    
    try {
      // Reset state
      setHasRecording(false);
      setAudioBlob(null);
      setAudioUrl(null);
      setRecordingDuration(0);
      audioChunksRef.current = [];
      
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });
      
      console.log('Got media stream');
      streamRef.current = stream;
      startTimeRef.current = Date.now();

      // Create MediaRecorder with supported format
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') 
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : 'audio/wav';

      console.log('Using MIME type:', mimeType);

      const mediaRecorder = new MediaRecorder(stream, { 
        mimeType: mimeType,
        audioBitsPerSecond: 128000
      });
      
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        console.log('Data available, size:', event.data.size);
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        console.log('MediaRecorder stopped, processing chunks:', audioChunksRef.current.length);
        
        if (audioChunksRef.current.length === 0) {
          console.warn('No audio chunks recorded');
          setIsRecording(false);
          return;
        }

        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        console.log('Created audio blob:', blob.size, 'bytes');
        
        setAudioBlob(blob);
        setAudioUrl(url);
        setHasRecording(true);
        setIsRecording(false);

        // Stop the recording timer
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }

        cleanup();
      };

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        setIsRecording(false);
        cleanup();
      };

      // Start recording
      mediaRecorder.start(1000); // Collect data every second
      setIsRecording(true);
      
      // Start duration timer
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setRecordingDuration(elapsed);
      }, 1000);

      console.log('Recording started successfully');
      
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(false);
      cleanup();
      
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          alert('Microphone permission denied. Please allow microphone access and try again.');
        } else if (error.name === 'NotFoundError') {
          alert('No microphone found. Please connect a microphone and try again.');
        } else {
          alert(`Recording error: ${error.message}`);
        }
      }
    }
  }, [isRecording, cleanup]);

  const stopRecording = useCallback(() => {
    console.log('Stop recording called, current state - isRecording:', isRecording, 'mediaRecorder state:', mediaRecorderRef.current?.state);
    
    if (!isRecording) {
      console.log('Not currently recording, ignoring stop request');
      return;
    }

    if (!mediaRecorderRef.current) {
      console.log('No MediaRecorder instance found');
      setIsRecording(false);
      return;
    }

    if (mediaRecorderRef.current.state === 'recording') {
      console.log('Stopping MediaRecorder...');
      try {
        mediaRecorderRef.current.stop();
        console.log('MediaRecorder.stop() called successfully');
        // Don't set isRecording to false here - let the stop event handler do it
      } catch (error) {
        console.error('Error calling MediaRecorder.stop():', error);
        setIsRecording(false);
        cleanup();
      }
    } else {
      console.log('MediaRecorder not in recording state:', mediaRecorderRef.current.state);
      setIsRecording(false);
      cleanup();
    }
  }, [isRecording, cleanup]);

  const playPause = useCallback(() => {
    if (!audioUrl) {
      console.log('No audio URL available');
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.onended = () => {
        console.log('Audio playback ended');
        setIsPlaying(false);
      };
      audioRef.current.onerror = (e) => {
        console.error('Audio playback error:', e);
        setIsPlaying(false);
      };
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      console.log('Audio paused');
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          console.log('Audio playing');
        })
        .catch(error => {
          console.error('Error playing audio:', error);
          setIsPlaying(false);
        });
    }
  }, [audioUrl, isPlaying]);

  const clearRecording = useCallback(() => {
    console.log('Clearing recording...');
    
    // Stop recording if active
    if (isRecording && mediaRecorderRef.current?.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
      } catch (error) {
        console.error('Error stopping recorder during clear:', error);
      }
    }
    
    // Stop playback
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    
    // Revoke URL
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    
    cleanup();
    
    // Reset all state
    setAudioUrl(null);
    setAudioBlob(null);
    setHasRecording(false);
    setIsPlaying(false);
    setIsRecording(false);
    setRecordingDuration(0);
    audioChunksRef.current = [];
    mediaRecorderRef.current = null;
    
    console.log('Recording cleared successfully');
  }, [audioUrl, isRecording, cleanup]);

  return {
    isRecording,
    isPlaying,
    hasRecording,
    audioUrl,
    startRecording,
    stopRecording,
    playPause,
    clearRecording,
    audioBlob,
    recordingDuration
  };
};
