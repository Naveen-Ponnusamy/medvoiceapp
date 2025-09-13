
import React from 'react';
import Layout from '@/components/Layout';
import { FileText, User, Calendar, Clock, Download, Edit3, Share2 } from 'lucide-react';

const Summary = () => {
  const patientSummary = {
    patient: {
      name: 'Sarah Johnson',
      id: 'PT001',
      age: 39,
      gender: 'Female',
      lastVisit: '2025-01-15'
    },
    visit: {
      date: '2025-01-15',
      duration: '45 minutes',
      type: 'Follow-up Consultation'
    },
    transcription: `Patient Visit Summary - January 15, 2025

Chief Complaint: Patient reports experiencing intermittent headaches over the past two weeks, primarily in the morning hours.

History of Present Illness: The patient describes the headaches as a dull, throbbing pain located in the frontal region. Pain intensity is moderate (5-6/10 on pain scale). Headaches typically last 2-3 hours and improve with over-the-counter ibuprofen. No associated nausea, vomiting, or visual disturbances reported.

Physical Examination: 
- Blood pressure: 128/82 mmHg
- Pulse: 72 bpm
- Temperature: 98.6°F
- Patient appears comfortable and alert
- Neurological examination shows normal cranial nerve function
- No focal deficits observed

Assessment and Plan: 
1. Likely tension-type headaches
2. Recommend stress reduction techniques
3. Adequate hydration (8-10 glasses water daily)
4. Regular sleep schedule (7-8 hours nightly)
5. Follow-up in 2 weeks if symptoms persist or worsen
6. Return sooner if severe headaches, vision changes, or neurological symptoms develop

Medications:
- Continue current medications
- Ibuprofen 400mg as needed for headache (max 3 times daily)

Next Appointment: Follow-up scheduled in 2 weeks (January 29, 2025)`,
    vitals: {
      bloodPressure: '128/82 mmHg',
      pulse: '72 bpm',
      temperature: '98.6°F',
      weight: '145 lbs',
      height: '5\'6"'
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="fade-in">
          <h1 className="text-display text-foreground mb-2">Patient Summary</h1>
          <p className="text-body text-muted-foreground">
            Complete medical record summary and transcription.
          </p>
        </div>

        {/* Patient Info Header */}
        <div className="clinic-card p-6 slide-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-heading font-bold text-foreground">{patientSummary.patient.name}</h2>
                <div className="flex items-center space-x-4 text-small text-muted-foreground">
                  <span>ID: {patientSummary.patient.id}</span>
                  <span>•</span>
                  <span>Age: {patientSummary.patient.age}</span>
                  <span>•</span>
                  <span>{patientSummary.patient.gender}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="clinic-button-primary flex items-center space-x-2">
                <Edit3 className="w-4 h-4" />
                <span>Edit</span>
              </button>
              <button className="p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <Share2 className="w-4 h-4 text-muted-foreground" />
              </button>
              <button className="p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <Download className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Visit Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Visit Details */}
            <div className="clinic-card p-6 scale-in">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-success" />
                </div>
                <h3 className="text-subheading font-semibold">Visit Details</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Date</span>
                  <span className="text-small font-medium">{patientSummary.visit.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Duration</span>
                  <span className="text-small font-medium">{patientSummary.visit.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Type</span>
                  <span className="text-small font-medium">{patientSummary.visit.type}</span>
                </div>
              </div>
            </div>

            {/* Vital Signs */}
            <div className="clinic-card p-6 scale-in">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-destructive-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="text-subheading font-semibold">Vital Signs</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Blood Pressure</span>
                  <span className="text-small font-medium">{patientSummary.vitals.bloodPressure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Pulse</span>
                  <span className="text-small font-medium">{patientSummary.vitals.pulse}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Temperature</span>
                  <span className="text-small font-medium">{patientSummary.vitals.temperature}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Weight</span>
                  <span className="text-small font-medium">{patientSummary.vitals.weight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-small text-muted-foreground">Height</span>
                  <span className="text-small font-medium">{patientSummary.vitals.height}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Transcription */}
          <div className="lg:col-span-2">
            <div className="clinic-card p-6 fade-in">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-subheading font-semibold">Medical Transcription</h3>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <div className="whitespace-pre-wrap text-body leading-relaxed">
                  {patientSummary.transcription}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 scale-in">
          <button className="clinic-button-primary">
            Schedule Follow-up
          </button>
          <button className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors">
            Print Summary
          </button>
          <button className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors">
            Email to Patient
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Summary;
