'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/app/contexts/auth-context';
import { Spinner } from '@/components/ui/spinner';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultEmail?: string;
}

export function LoginModal({ open, onOpenChange, defaultEmail = '' }: LoginModalProps) {
  const { loginByEmail, changePasswordAndLogin, isLoading } = useAuth();
  const [email, setEmail] = useState(defaultEmail);

  useEffect(() => {
    if (open && defaultEmail) setEmail(defaultEmail);
  }, [open, defaultEmail]);
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showVerificationCode, setShowVerificationCode] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [resolvedTenantId, setResolvedTenantId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const resetForm = () => {
    setPassword('');
    setVerificationCode('');
    setShowVerificationCode(false);
    setShowChangePassword(false);
    setResolvedTenantId(null);
    setNewPassword('');
    setConfirmPassword('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await loginByEmail(email, password, showVerificationCode ? verificationCode : undefined);
      onOpenChange(false);
      resetForm();
    } catch (err) {
      const e = err as Error & { code?: string; tenantId?: string };
      if (e.code === 'VERIFICATION_REQUIRED') {
        setShowVerificationCode(true);
        setError(e.message);
      } else if (e.code === 'PASSWORD_CHANGE_REQUIRED') {
        if (e.tenantId) setResolvedTenantId(e.tenantId);
        setShowChangePassword(true);
        setError(e.message || 'You must change your password before continuing.');
      } else {
        setError(e.message || 'Login failed');
      }
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    const tenantId = resolvedTenantId;
    if (!tenantId) {
      setError('Session expired. Please sign in again.');
      setShowChangePassword(false);
      return;
    }
    try {
      await changePasswordAndLogin(tenantId, email, password, newPassword);
      onOpenChange(false);
      resetForm();
    } catch (err) {
      setError((err as Error).message || 'Failed to change password');
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) resetForm(); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Sign in to TulizaStay</DialogTitle>
        </DialogHeader>
        {showChangePassword ? (
          <form onSubmit={handleChangePassword} className="space-y-4">
            {error && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">{error}</div>
            )}
            <p className="text-sm text-muted-foreground">
              You must change your password before signing in. Enter a new password below.
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium">New password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Confirm new password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                disabled={isLoading}
              />
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" className="flex-1" onClick={() => { setShowChangePassword(false); setNewPassword(''); setConfirmPassword(''); setError(''); }} disabled={isLoading}>
                Back
              </Button>
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={isLoading || newPassword.length < 6 || newPassword !== confirmPassword}>
                {isLoading ? <><Spinner className="w-4 h-4 mr-2" />Changing...</> : 'Change Password'}
              </Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">{error}</div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            {showVerificationCode && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Verification code</label>
                <Input
                  type="text"
                  placeholder="Enter 6-digit code from email"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                  disabled={isLoading}
                />
              </div>
            )}
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading || (showVerificationCode && verificationCode.length !== 6)}>
              {isLoading ? <><Spinner className="w-4 h-4 mr-2" />Signing in...</> : 'Sign In'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
