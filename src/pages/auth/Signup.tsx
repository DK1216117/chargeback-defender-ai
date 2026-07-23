import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, ArrowRight, ShieldCheck as CheckIcon } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../hooks/useToast';
import { useApp } from '../../context/AppContext';

const signupSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  shopifyDomain: z.string().min(1, 'Shopify domain is required').regex(/\.myshopify\.com$/, 'Domain must end with .myshopify.com'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  agree: z.literal(true, {
    message: 'You must agree to the terms'
  })
});

type SignupSchema = z.infer<typeof signupSchema>;

export const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setCurrentUser } = useApp();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      shopifyDomain: '.myshopify.com'
    }
  });

  const onSubmit = async (data: SignupSchema) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCurrentUser({
        id: 'u-1',
        name: data.fullName,
        email: data.email,
        avatar: data.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase(),
        role: 'owner'
      });
      toast('Welcome! Onboarding successful.', 'success');
      navigate('/dashboard');
    }, 1500);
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
          <h2 className="text-xl font-extrabold text-white">Create your account</h2>
          <p className="text-xs text-gray-500 font-semibold mt-1">Start your 14-day free trial today</p>
        </div>

        {/* Form fields */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            error={errors.fullName?.message}
            {...register('fullName')}
          />

          <Input
            label="Work Email"
            type="email"
            placeholder="john@company.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Shopify Domain (.myshopify.com)"
            type="text"
            placeholder="your-store.myshopify.com"
            error={errors.shopifyDomain?.message}
            {...register('shopifyDomain')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Min. 6 characters"
            error={errors.password?.message}
            {...register('password')}
          />

          {/* Terms checkbox */}
          <div className="flex items-start gap-2.5 px-0.5 pt-1">
            <input
              id="agree"
              type="checkbox"
              className="mt-1 h-3.5 w-3.5 rounded border-white/5 bg-[#0d0d11]/80 text-purple-600 focus:ring-purple-500/50"
              {...register('agree')}
            />
            <label htmlFor="agree" className="text-[10px] font-semibold text-gray-500 leading-normal">
              I agree to the{' '}
              <a href="#" className="text-purple-400 hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-purple-400 hover:underline">
                Privacy Policy
              </a>
              .
            </label>
          </div>
          {errors.agree && (
            <p className="text-xs text-rose-400 font-medium mt-0.5 px-0.5">{errors.agree.message}</p>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-4"
            isLoading={loading}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Create Free Account
          </Button>
        </form>

        {/* Footer link */}
        <p className="text-center text-xs font-semibold text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-bold">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
};
export default Signup;
