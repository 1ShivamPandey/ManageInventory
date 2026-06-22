import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema, LoginInput } from '@schemas/index';
import { AuthLayout } from '@layouts/AuthLayout';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Alert } from '@components/ui/Alert';
import { useLogin } from '@hooks/useAuth';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const { mutate: login, isPending, error } = useLogin();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = (data: LoginInput) => {
    setSubmitError(null);
    login(data, {
      onSuccess: () => {
        navigate('/dashboard');
      },
      onError: (err: any) => {
        setSubmitError(err.message || 'Login failed. Please try again.');
      },
    });
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your inventory account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {(submitError || error) && (
          <Alert
            type="error"
            message={submitError || error?.message || 'An error occurred'}
            onClose={() => setSubmitError(null)}
          />
        )}

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded" />
            <span className="text-secondary-600">Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-primary-500 hover:text-primary-600">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full"
          loading={isPending}
          disabled={isPending}
        >
          Sign In
        </Button>

        <p className="text-center text-sm text-secondary-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-500 hover:text-primary-600 font-medium">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
