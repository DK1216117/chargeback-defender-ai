import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../hooks/useToast';
import { useApp } from '../../context/AppContext';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

type LoginSchema = z.infer<typeof loginSchema>;

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setCurrentUser } = useApp();
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginSchema) => {
    setLoading(true);
    // Simulate login call
    setTimeout(() => {
      setLoading(false);
      setCurrentUser({
        id: 'u-1',
        name: 'Alexander Hamilton',
        email: data.email,
        avatar: 'AH',
        role: 'owner'
      });
      toast('Login successful! Welcome back.', 'success');
      navigate('/dashboard');
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setSocialLoading(true);
    setTimeout(() => {
      setSocialLoading(false);
      setCurrentUser({
        id: 'u-1',
        name: 'Alexander Hamilton',
        email: 'alex@defender.ai',
        avatar: 'AH',
        role: 'owner'
      });
      toast('Connected via Google account.', 'success');
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-gray-100 flex items-center justify-center p-6 relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="w-full max-w-md glass-panel border border-white/5 rounded-2xl shadow-2xl p-8 relative z-10">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="h-10 w-10 rounded-xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <ShieldCheck className="h-5 w-5" />
          </Link>
          <h2 className="text-xl font-extrabold text-white">Log in to your account</h2>
          <p className="text-xs text-gray-500 font-semibold mt-1">Protect your Shopify revenue automatically</p>
        </div>

        {/* Social login */}
        <button
          onClick={handleGoogleLogin}
          disabled={socialLoading || loading}
          className="w-full flex items-center justify-center gap-3.5 bg-white/3 border border-white/5 hover:border-white/10 rounded-xl py-2.5 text-xs font-bold text-gray-300 hover:text-gray-200 transition-colors mb-6 cursor-pointer"
        >
          {socialLoading ? (
            <span className="h-4 w-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
          )}
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-x-0 h-px bg-white/5" />
          <span className="relative bg-[#0d0d12]/90 px-3 text-[10px] font-extrabold text-gray-600 uppercase tracking-widest">
            or email login
          </span>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4.5">
          <Input
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="space-y-1">
            <div className="flex justify-between items-center px-0.5">
              <label className="text-xs font-semibold text-gray-400">Password</label>
              <Link
                to="/forgot-password"
                className="text-[10px] font-bold text-purple-400 hover:text-purple-300"
              >
                Forgot Password?
              </Link>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className={`w-full bg-[#0d0d11]/80 border ${
                errors.password ? 'border-rose-500/50 focus:ring-rose-500/20' : 'border-white/5 focus:border-purple-500/40 focus:ring-purple-500/10'
              } hover:border-white/10 rounded-xl px-3.5 py-2 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 transition-all duration-200`}
              {...register('password')}
            />
            {errors.password && (
              <p className="text-xs text-rose-400 font-medium mt-1">{errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-2"
            isLoading={loading}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Sign In to Dashboard
          </Button>
        </form>

        {/* Join footer */}
        <p className="text-center text-xs font-semibold text-gray-500 mt-8">
          Don't have an account yet?{' '}
          <Link to="/signup" className="text-purple-400 hover:text-purple-300 font-bold">
            Sign up free
          </Link>
        </p>

      </div>
    </div>
  );
};
export default Login;
