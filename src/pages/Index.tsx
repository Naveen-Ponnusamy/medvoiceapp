
import { useAuth } from '@/hooks/useAuth';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, FileText, Users, Shield, Star, ArrowRight, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthButton from '@/components/AuthButton';

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation Header */}
      <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Mic className="w-5 h-5 text-blue-400" />
              </div>
              <span className="font-bold text-xl text-white">Clinic Voice Log</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <Button onClick={() => navigate('/recorder')} className="bg-blue-600 hover:bg-blue-700 text-white">
                    Start Recording
                  </Button>
                  <Button onClick={() => navigate('/subscription')} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                    Upgrade
                  </Button>
                  <AuthButton />
                </>
              ) : (
                <>
                  <Button onClick={() => navigate('/subscription')} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                    Pricing
                  </Button>
                  <Button onClick={() => navigate('/auth')} className="bg-blue-600 hover:bg-blue-700 text-white">
                    Sign In
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          {user ? (
            <div className="space-y-8">
              <Badge className="mb-6 bg-green-500/20 text-green-400 border-green-500/20 hover:bg-green-500/30">
                ✨ Welcome back, {user.email}!
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Ready to Record
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Your Next Session?</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Your medical documentation workspace is ready. Start recording patient consultations and get instant AI transcriptions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Button
                  size="lg"
                  onClick={() => navigate('/recorder')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg shadow-lg shadow-blue-500/20"
                >
                  <Mic className="w-5 h-5 mr-2" />
                  Start Recording Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/subscription')}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg"
                >
                  View Plans
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <Badge className="mb-6 bg-blue-500/20 text-blue-400 border-blue-500/20 hover:bg-blue-500/30">
                ✨ AI-Powered Medical Documentation
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Transform Your
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Medical Practice</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Record patient consultations, get instant AI transcriptions, and streamline your documentation workflow. 
                Built specifically for healthcare professionals in India.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Button
                  size="lg"
                  onClick={() => navigate('/auth')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg shadow-lg shadow-blue-500/20"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/subscription')}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  View Demo
                </Button>
              </div>
            </div>
          )}

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>1000+ Doctors</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything You Need for Medical Documentation
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Streamline your workflow with our comprehensive suite of medical documentation tools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mic className="w-8 h-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl font-semibold text-white">Voice Recording</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-300">
                  High-quality audio recording with real-time waveform visualization and secure cloud storage
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-green-400" />
                </div>
                <CardTitle className="text-xl font-semibold text-white">AI Transcription</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-300">
                  Advanced AI-powered transcription with medical terminology recognition and instant text generation
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-400" />
                </div>
                <CardTitle className="text-xl font-semibold text-white">Secure & Compliant</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-300">
                  End-to-end encryption, HIPAA compliance, and secure patient data management for peace of mind
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Choose the plan that fits your practice. All plans include unlimited recordings and AI transcription.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader className="text-center">
                <CardTitle className="text-lg font-semibold text-white">Monthly</CardTitle>
                <div className="text-3xl font-bold text-white">₹999</div>
                <CardDescription className="text-gray-300">per month</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800/50 border-2 border-blue-500 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-blue-500 text-white">Most Popular</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-lg font-semibold text-white">Half Yearly</CardTitle>
                <div className="text-3xl font-bold text-white">₹4,999</div>
                <CardDescription className="text-gray-300">17% OFF</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader className="text-center">
                <CardTitle className="text-lg font-semibold text-white">Yearly</CardTitle>
                <div className="text-3xl font-bold text-white">₹8,999</div>
                <CardDescription className="text-gray-300">25% OFF</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <Button
            size="lg"
            onClick={() => navigate('/subscription')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg shadow-lg shadow-blue-500/20"
          >
            View All Plans
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Mic className="w-5 h-5 text-blue-400" />
            </div>
            <span className="font-bold text-xl text-white">Clinic Voice Log</span>
          </div>
          <p className="text-gray-300 mb-6">
            Empowering healthcare professionals with AI-powered documentation tools
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
