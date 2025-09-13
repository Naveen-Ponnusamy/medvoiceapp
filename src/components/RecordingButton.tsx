
import React from 'react';
import { Mic, Square, Play, Pause, Trash2, Save } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface RecordingButtonProps {
  onStartRecording: () => void;
  onStopRecording: () => void;
  onPlayPause: () => void;
  onSaveRecording?: () => void;
  onClearRecording?: () => void;
  isRecording: boolean;
  isPlaying: boolean;
  hasRecording: boolean;
  recordingDuration?: number;
  isSaving?: boolean;
}

const RecordingButton = ({
  onStartRecording,
  onStopRecording,
  onPlayPause,
  onSaveRecording,
  onClearRecording,
  isRecording,
  isPlaying,
  hasRecording,
  recordingDuration = 0,
  isSaving = false
}: RecordingButtonProps) => {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Main Recording Button */}
      <div className="relative">
        <button
          onClick={isRecording ? onStopRecording : onStartRecording}
          disabled={false}
          className={`
            w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl border-4
            ${isRecording 
              ? 'bg-red-600 hover:bg-red-700 border-red-400 animate-pulse shadow-red-500/30' 
              : 'bg-blue-600 hover:bg-blue-700 border-blue-400 shadow-blue-500/30 hover:shadow-blue-500/50'
            }
          `}
        >
          {isRecording ? (
            <Square className="w-12 h-12 text-white" />
          ) : (
            <Mic className="w-12 h-12 text-white" />
          )}
        </button>
        
        {isRecording && (
          <div className="absolute -inset-4 rounded-full border-4 border-red-500/50 animate-ping"></div>
        )}
      </div>

      {/* Recording Status */}
      <div className="text-center space-y-2">
        <p className="text-lg font-medium text-white">
          {isRecording ? (
            <span className="flex items-center justify-center space-x-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              <span>Recording... {formatDuration(recordingDuration)}</span>
            </span>
          ) : (
            'Click to Start Recording'
          )}
        </p>
        
        {isRecording && (
          <div className="flex items-center justify-center space-x-1">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-6 bg-red-500 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                ></div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recording Controls - Show Stop button while recording */}
      {isRecording && (
        <div className="flex space-x-3">
          <Button
            onClick={onStopRecording}
            className="bg-red-600 hover:bg-red-700 text-white flex items-center space-x-2 px-6 py-3"
          >
            <Square className="w-5 h-5" />
            <span>Stop Recording</span>
          </Button>
        </div>
      )}

      {/* Playback and Save Controls - Show after recording stopped */}
      {hasRecording && !isRecording && (
        <div className="flex flex-col space-y-3">
          <div className="flex space-x-3">
            <Button
              onClick={onPlayPause}
              className="bg-green-600 hover:bg-green-700 text-white flex items-center space-x-2 px-6 py-3"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </Button>
            
            {onClearRecording && (
              <Button
                onClick={onClearRecording}
                variant="outline"
                className="flex items-center space-x-2 border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700 px-6 py-3"
              >
                <Trash2 className="w-5 h-5" />
                <span>Clear</span>
              </Button>
            )}
          </div>

          {/* Save Button */}
          {onSaveRecording && (
            <Button
              onClick={onSaveRecording}
              disabled={isSaving}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-400 text-white flex items-center justify-center space-x-2 py-3 text-lg shadow-lg shadow-blue-500/20"
            >
              <Save className="w-5 h-5" />
              <span>{isSaving ? 'Saving...' : 'Save Recording'}</span>
            </Button>
          )}
        </div>
      )}

      {/* Recording Instructions */}
      {!isRecording && !hasRecording && (
        <div className="text-center text-gray-400 max-w-sm">
          <p className="text-sm">
            Click the microphone button to start recording your consultation. 
            Your browser will ask for microphone permission.
          </p>
        </div>
      )}
    </div>
  );
};

export default RecordingButton;
