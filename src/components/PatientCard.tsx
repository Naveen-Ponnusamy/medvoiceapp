
import React from 'react';
import { User, Calendar, Clock, FileText } from 'lucide-react';

interface PatientCardProps {
  name: string;
  id: string;
  lastVisit: string;
  status: 'scheduled' | 'completed' | 'pending';
  onClick?: () => void;
}

const PatientCard = ({ name, id, lastVisit, status, onClick }: PatientCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/20 border-success/30';
      case 'scheduled': return 'text-primary bg-primary/20 border-primary/30';
      case 'pending': return 'text-destructive bg-destructive/20 border-destructive/30';
      default: return 'text-muted-foreground bg-muted/20 border-muted/30';
    }
  };

  return (
    <div 
      className="clinic-card p-6 cursor-pointer fade-in hover:scale-[1.02] hover:shadow-dark-glow transition-all duration-300 group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary/30 transition-colors">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-subheading font-semibold text-foreground">{name}</h3>
            <p className="text-small text-muted-foreground">ID: {id}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-small font-medium capitalize border ${getStatusColor(status)}`}>
          {status}
        </span>
      </div>
      
      <div className="flex items-center justify-between text-small text-muted-foreground">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4" />
          <span>Last visit: {lastVisit}</span>
        </div>
        <div className="flex items-center space-x-4 opacity-60 group-hover:opacity-100 transition-opacity">
          <Clock className="w-4 h-4" />
          <FileText className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default PatientCard;
