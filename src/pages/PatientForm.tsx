
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { User, Calendar, Phone, Mail, MapPin, Heart, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PatientForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Patient data:', formData);
    // In a real app, save to database
    navigate('/recorder');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="fade-in">
          <h1 className="text-display text-foreground mb-2">Patient Registration</h1>
          <p className="text-body text-muted-foreground">
            Enter patient information for medical record management.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 slide-in">
          {/* Personal Information */}
          <div className="clinic-card p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-subheading font-semibold">Personal Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="Enter first name"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="Enter last name"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  required
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Gender *
                </label>
                <select
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="clinic-card p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-success" />
              </div>
              <h2 className="text-subheading font-semibold">Contact Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="patient@example.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-small font-medium text-foreground mb-2">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="123 Main St, City, State 12345"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Emergency Contact
                </label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="Emergency contact name"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Emergency Phone
                </label>
                <input
                  type="tel"
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleInputChange}
                  className="clinic-input w-full"
                  placeholder="Emergency contact phone"
                />
              </div>
            </div>
          </div>

          {/* Medical Information */}
          <div className="clinic-card p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-destructive-100 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-destructive" />
              </div>
              <h2 className="text-subheading font-semibold">Medical Information</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Medical History
                </label>
                <textarea
                  name="medicalHistory"
                  value={formData.medicalHistory}
                  onChange={handleInputChange}
                  rows={3}
                  className="clinic-input w-full resize-none"
                  placeholder="Previous conditions, surgeries, hospitalizations..."
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-destructive" />
                  <span>Allergies</span>
                </label>
                <textarea
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleInputChange}
                  rows={2}
                  className="clinic-input w-full resize-none"
                  placeholder="Drug allergies, food allergies, environmental allergies..."
                />
              </div>
              <div>
                <label className="block text-small font-medium text-foreground mb-2">
                  Current Medications
                </label>
                <textarea
                  name="currentMedications"
                  value={formData.currentMedications}
                  onChange={handleInputChange}
                  rows={3}
                  className="clinic-input w-full resize-none"
                  placeholder="List all current medications with dosages..."
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 scale-in">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="clinic-button-success"
            >
              Save Patient & Continue
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default PatientForm;
