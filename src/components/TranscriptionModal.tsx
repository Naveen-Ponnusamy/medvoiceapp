
import React from 'react';
import { X, User, Calendar, Clock, FileText, Copy, Download } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface TranscriptionModalProps {
  visit: any;
  isOpen: boolean;
  onClose: () => void;
}

const TranscriptionModal = ({ visit, isOpen, onClose }: TranscriptionModalProps) => {
  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(visit.preview || '');
      // Could add toast notification here
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleDownload = () => {
    const content = `Patient Visit Transcription
    
Patient ID: ${visit.patient_id}
Date: ${formatDate(visit.visit_date)}
Time: ${formatTime(visit.created_at)}
Clinician: ${visit.clinician || 'Not specified'}
Tags: ${visit.tags || 'None'}

Transcription:
${visit.preview || 'No transcription available'}`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcription_${visit.patient_id}_${visit.visit_date}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Visit Transcription</h2>
                <p className="text-sm text-muted-foreground">Patient: {visit.patient_id}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Visit Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{formatDate(visit.visit_date)}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{formatTime(visit.created_at)}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Clinician</p>
                  <p className="font-medium">{visit.clinician || 'Not specified'}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Tags */}
          {visit.tags && (
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">Tags</p>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
                {visit.tags}
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-2 mb-6">
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </Button>
            <Button
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </Button>
          </div>

          {/* Transcription Content */}
          <Card className="p-6 bg-muted/30">
            <h3 className="text-lg font-semibold text-foreground mb-4">Transcription</h3>
            <div className="prose prose-slate max-w-none">
              <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                {visit.preview || 'No transcription available for this visit.'}
              </p>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default TranscriptionModal;
