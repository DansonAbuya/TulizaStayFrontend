'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { api } from '@/app/lib/api-client';
import { ArrowLeft } from 'lucide-react';

export default function OnboardPage() {
  const [businessName, setBusinessName] = useState('');
  const [slug, setSlug] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<{ tenantSlug: string; adminEmail: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (adminPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      const res = await api.tenants.onboard({
        businessName: businessName.trim(),
        slug: slug.trim() || undefined,
        adminEmail: adminEmail.trim(),
        adminPassword,
      });
      setSuccess({ tenantSlug: res.tenantSlug, adminEmail: res.adminEmail });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Onboarding failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    const loginUrl = `/login?email=${encodeURIComponent(success.adminEmail)}&tenant=${encodeURIComponent(success.tenantSlug)}`;
    return (
      <div className="min-h-[100dvh] h-[100dvh] bg-gradient-to-br from-primary via-background to-accent flex items-center justify-center p-3 sm:p-4 overflow-auto">
        <Card className="max-w-md w-full p-4 sm:p-6 md:p-8 text-center space-y-4 sm:space-y-6 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div className="text-left">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              Back to home
            </Link>
          </div>
          <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-xl sm:text-2xl shrink-0">
            ✓
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Business onboarded</h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-2">
              Your tenant is ready. We&apos;ve sent a verification code to your email. Sign in and enter the code to complete setup and invite users.
            </p>
          </div>
          <Button asChild className="w-full shrink-0">
            <Link href={loginUrl}>Sign in as admin</Link>
          </Button>
        </Card>
      </div>
    );
  }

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
                <Image src="/logo.png" alt="TulizaStay" fill className="object-contain" />
              </div>
              <div className="text-center">
                <h1 className="text-xl sm:text-2xl font-bold text-primary">Onboard your business</h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Create your tenant. You&apos;ll be the admin and can invite users to roles.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {error && (
                <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">{error}</div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Business name</label>
                <Input
                  placeholder="Acme Hotels"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Slug <span className="text-muted-foreground font-normal">(optional)</span>
                </label>
                <Input
                  placeholder="acme-hotels"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">
                  Used in URLs. Leave blank to auto-generate from business name.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Admin email</label>
                <Input
                  type="email"
                  placeholder="admin@yourbusiness.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  required
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">You will sign in with this email as admin.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Admin password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                  minLength={8}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">Minimum 8 characters.</p>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner className="w-4 h-4 mr-2" />
                    Creating...
                  </>
                ) : (
                  'Create my business'
                )}
              </Button>
            </form>

            <p className="text-center text-xs sm:text-sm text-muted-foreground pt-1">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
