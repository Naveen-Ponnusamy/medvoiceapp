
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Github, Chrome, Mail, Mic } from 'lucide-react';

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle, signInWithGithub, signInWithEmail, signUpWithEmail, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Redirect if already authenticated
  if (user) {
    navigate('/');
    return null;
  }

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setLoading(true);
    const { error } = provider === 'google' 
      ? await signInWithGoogle() 
      : await signInWithGithub();
    
    if (error) {
      toast({
        title: "Authentication Error",
        description: error.message,
        variant: "destructive"
      });
    }
    setLoading(false);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please enter both email and password",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    const { error } = isSignUp 
      ? await signUpWithEmail(email, password)
      : await signInWithEmail(email, password);

    if (error) {
      toast({
        title: "Authentication Error",
        description: error.message,
        variant: "destructive"
      });
    } else if (isSignUp) {
      toast({
        title: "Check your email",
        description: "We've sent you a confirmation link"
      });
    } else {
      navigate('/');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-success/5"></div>
      
      <Card className="w-full max-w-md clinic-card relative z-10 shadow-dark-glow">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-dark-glow">
              <Mic className="w-7 h-7 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gradient-blue">
            Clinic Voice Log
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground">
            {isSignUp ? 'Create your account' : 'Sign in to your account'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Social Login Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => handleSocialLogin('google')}
              disabled={loading}
              variant="outline"
              className="w-full flex items-center justify-center space-x-2 hover:bg-accent border-border/50"
            >
              <Chrome className="w-4 h-4" />
              <span>Continue with Google</span>
            </Button>
            <Button
              onClick={() => handleSocialLogin('github')}
              disabled={loading}
              variant="outline"
              className="w-full flex items-center justify-center space-x-2 hover:bg-accent border-border/50"
            >
              <Github className="w-4 h-4" />
              <span>Continue with GitHub</span>
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="clinic-input"
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="clinic-input"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full clinic-button-primary flex items-center justify-center space-x-2 shadow-dark-glow hover:shadow-dark-glow-lg"
            >
              <Mail className="w-4 h-4" />
              <span>{isSignUp ? 'Sign Up' : 'Sign In'}</span>
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            </span>
            <Button
              onClick={() => setIsSignUp(!isSignUp)}
              variant="link"
              className="p-0 ml-1 text-primary hover:text-primary-600"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
