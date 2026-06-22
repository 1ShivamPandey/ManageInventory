import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChangePasswordSchema, ChangePasswordInput } from '@schemas/index';
import { useAuthStore } from '@store/auth.store';
import { useChangePassword } from '@hooks/useAuth';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Card } from '@components/ui/Card';
import { Alert } from '@components/ui/Alert';
import { Badge } from '@components/ui/Badge';
import { Loader } from '@components/ui/Loader';
import { User, Lock, LogOut, ShieldAlert } from 'lucide-react';
import { formatDate } from '@utils/formatters';

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const { mutate: changePassword, isPending } = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(ChangePasswordSchema),
  });

  const onPasswordSubmit = (data: ChangePasswordInput) => {
    setPasswordError(null);
    changePassword(data, {
      onSuccess: () => {
        setPasswordSuccess(true);
        setShowPasswordForm(false);
        reset();
        setTimeout(() => setPasswordSuccess(false), 3000);
      },
      onError: (error: any) => {
        setPasswordError(
          error?.response?.data?.message || 'Failed to change password. Please try again.'
        );
      },
    });
  };

  if (!user) {
    return <Loader fullScreen message="Loading settings..." />;
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900">Settings</h1>
        <p className="text-secondary-600 mt-2">Manage your profile and account settings</p>
      </div>

      {/* Success Alert */}
      {passwordSuccess && (
        <Alert type="success" autoClose>
          Password changed successfully!
        </Alert>
      )}

      {/* Error Alert */}
      {passwordError && (
        <Alert type="error" onClose={() => setPasswordError(null)}>
          {passwordError}
        </Alert>
      )}

      {/* Profile Section */}
      <Card title="Profile Information" icon={<User size={20} />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">
              First Name
            </label>
            <p className="text-lg text-secondary-900">{user.firstName}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">
              Last Name
            </label>
            <p className="text-lg text-secondary-900">{user.lastName}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">
              Email Address
            </label>
            <p className="text-lg text-secondary-900">{user.email}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">
              Role
            </label>
            <Badge variant={user.role === 'admin' ? 'danger' : 'info'}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </Badge>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">
              Member Since
            </label>
            <p className="text-lg text-secondary-900">
              {formatDate(new Date(user.createdAt || Date.now()))}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">
              Status
            </label>
            <Badge variant={user.status === 'active' ? 'success' : 'warning'}>
              {user.status === 'active' ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Change Password Section */}
      <Card title="Change Password" icon={<Lock size={20} />}>
        {!showPasswordForm ? (
          <div className="flex items-center justify-between">
            <p className="text-secondary-600">
              Update your password to keep your account secure.
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowPasswordForm(true)}
            >
              Change Password
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              placeholder="Enter your current password"
              error={errors.currentPassword?.message}
              {...register('currentPassword')}
            />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
              <p className="font-medium mb-2">Password Requirements:</p>
              <ul className="space-y-1 text-xs">
                <li>- Minimum 8 characters</li>
                <li>- At least one uppercase letter</li>
                <li>- At least one number</li>
                <li>- At least one special character (!@#$%^&*)</li>
              </ul>
            </div>

            <Input
              label="New Password"
              type="password"
              placeholder="Enter your new password"
              error={errors.newPassword?.message}
              {...register('newPassword')}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your new password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={isPending}
                disabled={isPending}
              >
                Update Password
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => {
                  setShowPasswordForm(false);
                  reset();
                }}
                disabled={isPending}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </Card>

      {/* Security Section */}
      {user.role === 'admin' && (
        <Card title="Security & Admin" icon={<ShieldAlert size={20} />}>
          <div className="space-y-4">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Admin Access:</strong> You have full access to all features and user management.
                Please ensure this account is kept secure with a strong password.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-secondary-200 rounded-lg">
                <h4 className="font-medium text-secondary-900 mb-2">Active Sessions</h4>
                <p className="text-secondary-600 text-sm">1 active session on this device</p>
              </div>

              <div className="p-4 border border-secondary-200 rounded-lg">
                <h4 className="font-medium text-secondary-900 mb-2">Last Login</h4>
                <p className="text-secondary-600 text-sm">
                  {formatDate(new Date(user.lastLogin || Date.now()))}
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Logout Section */}
      <Card title="Session">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-secondary-900 mb-1">Logout</h4>
            <p className="text-secondary-600 text-sm">
              Logout from this device and close your session.
            </p>
          </div>
          <Button
            variant="danger"
            size="md"
            onClick={logout}
            className="flex items-center gap-2"
          >
            <LogOut size={18} /> Logout
          </Button>
        </div>
      </Card>

      {/* Additional Info */}
      <Card className="bg-secondary-50">
        <div className="space-y-2 text-sm text-secondary-600">
          <p>
            <strong>Need Help?</strong> Check our documentation or contact support at{' '}
            <a href="mailto:support@manageinventory.com" className="text-primary-500 hover:underline">
              shivampandey109876@gmail.com
            </a>
          </p>
          <p className="text-xs text-secondary-500 pt-2">
            Last updated: {formatDate(new Date())}
          </p>
        </div>
      </Card>
    </div>
  );
}
