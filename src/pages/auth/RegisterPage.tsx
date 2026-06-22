import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterSchema, RegisterInput } from '@schemas/index';
import { AuthLayout } from '@layouts/AuthLayout';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Select } from '@components/ui/Select';
import { Alert } from '@components/ui/Alert';
import { useRegister } from '@hooks/useAuth';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { mutate: register, isPending, error } = useRegister();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(RegisterSchema),
  });

  const onSubmit = (data: RegisterInput) => {
    setSubmitError(null);
    register(data, {
      onSuccess: () => {
        navigate('/login', {
          state: { message: 'Registration successful! Please log in.' },
        });
      },
      onError: (err: any) => {
        setSubmitError(err.message || 'Registration failed. Please try again.');
      },
    });
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join us to manage your inventory">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {(submitError || error) && (
          <Alert
            type="error"
            message={submitError || error?.message || 'An error occurred'}
            onClose={() => setSubmitError(null)}
          />
        )}

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="First Name"
            placeholder="John"
            error={errors.firstName?.message}
            {...registerField('firstName')}
          />
          <Input
            label="Last Name"
            placeholder="Doe"
            error={errors.lastName?.message}
            {...registerField('lastName')}
          />
        </div>

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...registerField('email')}
        />

        <Select
          label="Role"
          options={[
            { value: 'admin', label: 'Administrator' },
            { value: 'manager', label: 'Manager' },
            { value: 'staff', label: 'Staff' },
          ]}
          error={errors.role?.message}
          {...registerField('role')}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          helperText="Min 8 characters with uppercase, numbers and special characters"
          {...registerField('password')}
        />

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full"
          loading={isPending}
          disabled={isPending}
        >
          Create Account
        </Button>

        <p className="text-center text-sm text-secondary-600">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-500 hover:text-primary-600 font-medium">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
