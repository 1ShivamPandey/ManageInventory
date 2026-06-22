import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChangePasswordSchema, ChangePasswordInput } from '@schemas/index';
import { useAuthStore } from '@store/auth.store';
import { useChangePassword } from '@hooks/useAuth';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Card } from '@components/ui/Card';
import { Badge } from '@components/ui/Badge';
import { User, Mail, Shield, Calendar, Key, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const { mutate: changePassword, isPending } = useChangePassword();
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(ChangePasswordSchema),
  });

  const onSubmit = (data: ChangePasswordInput) => {
    setSuccessMsg('');
    setErrorMsg('');
    changePassword(data, {
      onSuccess: () => {
        setSuccessMsg('Password changed successfully!');
        reset();
      },
      onError: (err: any) => {
        setErrorMsg(err?.message || 'Failed to change password. Check your current password.');
      },
    });
  };

  const getRoleBadgeVariant = (role?: string): 'success' | 'warning' | 'info' | 'secondary' => {
    switch (role) {
      case 'admin': return 'success';
      case 'manager': return 'warning';
      default: return 'info';
    }
  };

  const formatDate = (date?: Date | string) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900">My Profile</h1>
        <p className="text-secondary-600 mt-1">View your account details and manage your password</p>
      </div>

      {/* Avatar + Info Card */}
      <Card>
        <div className="flex items-center gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl font-bold text-primary-600">
              {user?.firstName?.[0]?.toUpperCase() ?? '?'}
              {user?.lastName?.[0]?.toUpperCase() ?? ''}
            </span>
          </div>

          {/* Name & Role */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-secondary-900">
              {user?.firstName} {user?.lastName}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant={getRoleBadgeVariant(user?.role)}>
                {user?.role?.toUpperCase()}
              </Badge>
              <Badge variant={user?.status === 'active' ? 'success' : 'warning'}>
                {user?.status}
              </Badge>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-secondary-200">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50">
            <Mail size={18} className="text-primary-500 flex-shrink-0" />
            <div>
              <p className="text-xs text-secondary-500 uppercase tracking-wide">Email</p>
              <p className="text-sm font-medium text-secondary-900">{user?.email ?? 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50">
            <Shield size={18} className="text-primary-500 flex-shrink-0" />
            <div>
              <p className="text-xs text-secondary-500 uppercase tracking-wide">Role</p>
              <p className="text-sm font-medium text-secondary-900 capitalize">{user?.role ?? 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50">
            <User size={18} className="text-primary-500 flex-shrink-0" />
            <div>
              <p className="text-xs text-secondary-500 uppercase tracking-wide">Account Status</p>
              <p className="text-sm font-medium text-secondary-900 capitalize">{user?.status ?? 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50">
            <Calendar size={18} className="text-primary-500 flex-shrink-0" />
            <div>
              <p className="text-xs text-secondary-500 uppercase tracking-wide">Last Login</p>
              <p className="text-sm font-medium text-secondary-900">{formatDate(user?.lastLogin)}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Change Password Card */}
      <Card title="Change Password">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            placeholder="Enter current password"
            error={errors.currentPassword?.message}
            {...register('currentPassword')}
          />

          <Input
            label="New Password"
            type="password"
            placeholder="Min 8 chars, uppercase, number, special char"
            error={errors.newPassword?.message}
            {...register('newPassword')}
          />

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Re-enter new password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          {/* Success / Error messages */}
          {successMsg && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700">
              <CheckCircle size={16} />
              <span className="text-sm font-medium">{successMsg}</span>
            </div>
          )}
          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {errorMsg}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={isPending}
              disabled={isPending}
              className="flex items-center gap-2"
            >
              <Key size={16} />
              Update Password
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => { reset(); setSuccessMsg(''); setErrorMsg(''); }}
              disabled={isPending}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
