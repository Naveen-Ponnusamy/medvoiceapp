import React from 'react';
import { FileText, Copy, Download, Edit3 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

interface TranscriptionDisplayProps {
  transcription: string;
  isLoading: boolean;
  onEdit: (newText: string) => void;
}

const TranscriptionDisplay = ({ transcription, isLoading, onEdit }: TranscriptionDisplayProps) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editText, setEditText] = React.useState(transcription);

  React.useEffect(() => {
    setEditText(transcription);
  }, [transcription]);

  const handleSave = () => {
    onEdit(editText);
    setIsEditing(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(transcription);
      // Toast would be nice here but keeping it simple
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([transcription], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcription_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <Card className="p-6 bg-gray-800/50 border-gray-600">
        <div className="animate-pulse">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gray-700 rounded-lg"></div>
            <div className="h-6 bg-gray-700 rounded w-32"></div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            <div className="h-4 bg-gray-700 rounded w-2/3"></div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-gray-800/50 border-gray-600">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Transcription</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant="outline"
            size="sm"
            className="border-gray-600 hover:bg-gray-700 text-gray-300"
          >
            <Edit3 className="w-4 h-4" />
          </Button>
          <Button
            onClick={handleCopy}
            variant="outline"
            size="sm"
            className="border-gray-600 hover:bg-gray-700 text-gray-300"
          >
            <Copy className="w-4 h-4" />
          </Button>
          <Button
            onClick={handleDownload}
            variant="outline"
            size="sm"
            className="border-gray-600 hover:bg-gray-700 text-gray-300"
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <Textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full min-h-[200px] bg-gray-700 border-gray-600 text-white placeholder-gray-400 resize-none"
            placeholder="Edit transcription..."
          />
          <div className="flex justify-end space-x-2">
            <Button
              onClick={() => {
                setIsEditing(false);
                setEditText(transcription);
              }}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Save Changes
            </Button>
          </div>
        </div>
      ) : (
        <div className="prose prose-slate max-w-none">
          <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
            {transcription || 'No transcription available. Record audio to generate transcription.'}
          </p>
        </div>
      )}
    </Card>
  );
};

export default TranscriptionDisplay;
