'use client';

import { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/app/contexts/auth-context';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { ArrowLeft } from 'lucide-react';

function LoginForm() {
  const { loginByEmail, changePasswordAndLogin, isLoading, isAuthenticated, user, isInitialized } = useAuth();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showVerificationCode, setShowVerificationCode] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [resolvedTenantId, setResolvedTenantId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isInitialized && isAuthenticated && user) {
      window.location.href = '/dashboard';
    }
  }, [isInitialized, isAuthenticated, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await loginByEmail(email, password, showVerificationCode ? verificationCode : undefined);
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
    } catch (err) {
      setError((err as Error).message || 'Failed to change password');
    }
  };

  return (
    <div className="min-h-[100dvh] h-[100dvh] bg-gradient-to-br from-primary via-background to-accent flex items-center justify-center p-3 sm:p-4 overflow-auto">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md my-auto shrink-0">
        <Card className="border border-border shadow-2xl max-h-[calc(100dvh-1.5rem)] flex flex-col">
          <div className="pt-1 pb-4 sm:pt-2 sm:pb-6 md:pt-3 md:pb-8 px-4 sm:px-6 md:px-8 space-y-4 sm:space-y-5 overflow-y-auto min-h-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-1"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              Back to home
            </Link>
            <div className="flex flex-col items-center gap-1 sm:gap-2 shrink-0">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16">
                <Image
                  src="/logo.png"
                  alt="TulizaStay"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-primary">TulizaStay</h1>
                <p className="text-xs sm:text-sm text-muted-foreground">Property Management</p>
              </div>
            </div>

            {showChangePassword ? (
              <form onSubmit={handleChangePassword} className="space-y-3 sm:space-y-4">
                {error && (
                  <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
                    {error}
                  </div>
                )}
                <p className="text-sm text-muted-foreground">
                  You must change your password before signing in. Enter a new password below.
                </p>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">New password</label>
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
                  <label className="text-sm font-medium text-foreground">Confirm new password</label>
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
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowChangePassword(false);
                      setNewPassword('');
                      setConfirmPassword('');
                      setError('');
                    }}
                    disabled={isLoading}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={isLoading || newPassword.length < 6 || newPassword !== confirmPassword}
                  >
                    {isLoading ? (
                      <>
                        <Spinner className="w-4 h-4 mr-2" />
                        Changing...
                      </>
                    ) : (
                      'Change Password'
                    )}
                  </Button>
                </div>
              </form>
            ) : (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {error && (
                <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email Address</label>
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
                <label className="text-sm font-medium text-foreground">Password</label>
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
                  <label className="text-sm font-medium text-foreground">Verification code</label>
                  <Input
                    type="text"
                    placeholder="Enter 6-digit code from email"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    disabled={isLoading}
                  />
                  <p className="text-xs text-muted-foreground">
                    Check your email for the verification code we sent you.
                  </p>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={isLoading || (showVerificationCode && verificationCode.length !== 6)}
              >
                {isLoading ? (
                  <>
                    <Spinner className="w-4 h-4 mr-2" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
            )}

            <p className="text-center text-xs sm:text-sm text-muted-foreground pt-1">
              New business?{' '}
              <Link href="/onboard" className="text-primary hover:underline">
                Onboard your organization
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[100dvh] h-[100dvh] bg-gradient-to-br from-primary via-background to-accent flex items-center justify-center">
        <Spinner className="w-8 h-8 text-primary" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
