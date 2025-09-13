
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Zap, Shield, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const Subscription = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  // Load Razorpay script dynamically
  useEffect(() => {
    const loadRazorpayScript = () => {
      return new Promise((resolve) => {
        // Check if script already exists
        const existingScript = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
        if (existingScript) {
          if (window.Razorpay) {
            setRazorpayLoaded(true);
            resolve(true);
          } else {
            existingScript.addEventListener('load', () => {
              setRazorpayLoaded(true);
              resolve(true);
            });
          }
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => {
          console.log('Razorpay script loaded successfully');
          setRazorpayLoaded(true);
          resolve(true);
        };
        script.onerror = () => {
          console.error('Failed to load Razorpay script');
          toast({
            title: "Payment Gateway Error",
            description: "Failed to load payment gateway. Please check your internet connection.",
            variant: "destructive"
          });
          resolve(false);
        };
        document.head.appendChild(script);
      });
    };

    loadRazorpayScript();
  }, [toast]);

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: 999,
      period: 'month',
      description: 'Perfect for getting started',
      features: [
        'Unlimited voice recordings',
        'AI transcription & summarization',
        'Patient management system',
        'Secure cloud storage',
        'Email support',
        'Mobile app access'
      ],
      icon: Zap,
      popular: false
    },
    {
      id: 'halfyearly',
      name: 'Half Yearly',
      price: 4999,
      originalPrice: 5994,
      period: '6 months',
      description: 'Most popular choice',
      features: [
        'Everything in Monthly',
        '2 months free',
        'Priority support',
        'Advanced analytics',
        'Custom templates',
        'Team collaboration'
      ],
      icon: Crown,
      popular: true,
      savings: '17% OFF'
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: 8999,
      originalPrice: 11988,
      period: 'year',
      description: 'Best value for money',
      features: [
        'Everything in Half Yearly',
        '4 months free',
        'Dedicated account manager',
        'API access',
        'White-label options',
        'Custom integrations'
      ],
      icon: Shield,
      popular: false,
      savings: '25% OFF'
    }
  ];

  const handleSubscribe = async (planId: string, amount: number) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to subscribe",
        variant: "destructive"
      });
      navigate('/auth');
      return;
    }

    if (!razorpayLoaded || !window.Razorpay) {
      toast({
        title: "Payment Gateway Loading",
        description: "Please wait for payment gateway to load and try again",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    try {
      const selectedPlan = plans.find(p => p.id === planId);
      console.log('Initiating payment for plan:', selectedPlan);

      const options = {
        key: "rzp_test_RBstq37VHsfaSF", // Updated with correct test key
        amount: amount * 100,
        currency: "INR",
        name: "Voice Clinic Assistant",
        description: `${selectedPlan?.name} Subscription`,
        image: "/favicon.ico",
        handler: function (response: any) {
          console.log('Payment successful:', response);
          toast({
            title: "Payment Successful!",
            description: `Thank you for subscribing to ${selectedPlan?.name} plan. Payment ID: ${response.razorpay_payment_id}`,
          });
          setLoading(false);
          // Redirect to dashboard or success page
          navigate('/');
        },
        prefill: {
          name: user.user_metadata?.full_name || user.email?.split('@')[0] || '',
          email: user.email || '',
          contact: user.user_metadata?.phone || ''
        },
        notes: {
          plan_id: planId,
          user_id: user.id
        },
        theme: {
          color: "#3b82f6"
        },
        modal: {
          ondismiss: function() {
            console.log('Payment modal dismissed by user');
            setLoading(false);
          }
        },
        retry: {
          enabled: true,
          max_count: 3
        }
      };

      console.log('Creating Razorpay checkout with options:', { ...options, key: 'rzp_test_***' });
      
      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', function (response: any) {
        console.error('Payment failed:', response.error);
        toast({
          title: "Payment Failed",
          description: response.error.description || "Payment was not successful. Please try again.",
          variant: "destructive"
        });
        setLoading(false);
      });

      console.log('Opening Razorpay checkout...');
      rzp.open();
      
    } catch (error) {
      console.error('Payment initialization error:', error);
      toast({
        title: "Payment Error",
        description: "Failed to initialize payment. Please try again.",
        variant: "destructive"
      });
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    navigate('/auth');
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-md border-b border-border/50 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 border-border/50 hover:bg-accent"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Choose Your Plan</h1>
          </div>
          {!razorpayLoaded && (
            <div className="text-sm text-muted-foreground">Loading payment gateway...</div>
          )}
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Upgrade Your Medical Practice
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your medical practice. All plans include unlimited recordings, 
            AI transcription, and secure patient data management.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.id} 
                className={`relative ${plan.popular ? 'ring-2 ring-primary scale-105' : ''} bg-card border-border hover:shadow-lg transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                {plan.savings && (
                  <div className="absolute -top-2 -right-2">
                    <Badge variant="destructive" className="bg-red-500 text-white">
                      {plan.savings}
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
                  <CardDescription className="text-muted-foreground">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="text-center">
                  <div className="mb-6">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-4xl font-bold text-foreground">₹{plan.price.toLocaleString()}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    {plan.originalPrice && (
                      <div className="mt-2">
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{plan.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-sm text-green-500 ml-2">
                          Save ₹{(plan.originalPrice - plan.price).toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 text-left">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handleSubscribe(plan.id, plan.price)}
                    disabled={loading || !razorpayLoaded}
                    className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/90'} transition-colors`}
                  >
                    {loading ? 'Processing...' : !razorpayLoaded ? 'Loading...' : 'Subscribe Now'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Why Choose Voice Clinic Assistant?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-500" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Secure & Compliant</h4>
              <p className="text-muted-foreground">HIPAA compliant with end-to-end encryption</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-500" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">AI-Powered</h4>
              <p className="text-muted-foreground">Advanced AI for accurate transcription and insights</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-purple-500" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Professional Grade</h4>
              <p className="text-muted-foreground">Built specifically for healthcare professionals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
