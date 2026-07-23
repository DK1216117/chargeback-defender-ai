import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, Mail, ArrowLeft, Send } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../hooks/useToast';

const forgotSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address')
});

type ForgotSchema = z.infer<typeof forgotSchema>;

export const ForgotPassword: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotSchema>({
    resolver: zodResolver(forgotSchema)
  });

  const onSubmit = async (data: ForgotSchema) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast('Verification link dispatched to email.', 'info');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-gray-100 flex items-center justify-center p-6 relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="w-full max-w-md glass-panel border border-white/5 rounded-2xl shadow-2xl p-8 relative z-10">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-6">
          <Link to="/" className="h-10 w-10 rounded-xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <ShieldCheck className="h-5 w-5" />
          </Link>
          <h2 className="text-xl font-extrabold text-white">Reset your password</h2>
          <p className="text-xs text-gray-500 font-semibold mt-1">We'll email you a recovery link</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Work Email Address"
              type="email"
              placeholder="name@company.com"
              error={errors.email?.message}
              {...register('email')}
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              isLoading={loading}
              rightIcon={<Send className="h-4 w-4" />}
            >
              Send Reset Link
            </Button>
          </form>
        ) : (
          <div className="text-center py-4 space-y-4 animate-in fade-in duration-200">
            <div className="h-10 w-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
              <Mail className="h-5 w-5" />
            </div>
            <p className="text-xs text-gray-300 font-semibold max-w-xs mx-auto leading-relaxed">
              We have sent a verification email to your address. Please follow the instructions to reset your credentials.
            </p>
            <Button variant="outline" size="sm" onClick={() => setSubmitted(false)} className="mx-auto">
              Resend email
            </Button>
          </div>
        )}

        <div className="border-t border-white/5 mt-6 pt-5 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to log in
          </Link>
        </div>

      </div>
    </div>
  );
};
export default ForgotPassword;
