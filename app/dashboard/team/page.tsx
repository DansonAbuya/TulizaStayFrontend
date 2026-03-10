'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/app/contexts/auth-context';
import { api } from '@/app/lib/api-client';
import { Spinner } from '@/components/ui/spinner';
import {
  Plus,
  Search,
  Mail,
  UserPlus,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

const roleLabels: Record<string, string> = {
  admin: 'Admin',
  property_manager: 'Property Manager',
  reception: 'Reception',
  housekeeping: 'Housekeeping',
  maintenance: 'Maintenance',
  finance: 'Finance',
};

export default function TeamPage() {
  const { tenantId } = useAuth();
  const [users, setUsers] = useState<Array<{ id: number; email: string; role: string }>>([]);
  const [roles, setRoles] = useState<Array<{ id: number; name: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [invitePassword, setInvitePassword] = useState('');
  const [inviteRole, setInviteRole] = useState('');
  const [inviting, setInviting] = useState(false);
  const [inviteError, setInviteError] = useState('');

  useEffect(() => {
    const fetch = async () => {
      if (!tenantId) {
        setLoading(false);
        return;
      }
      try {
        setError('');
        const [usersRes, rolesRes] = await Promise.all([
          api.users.list({ page: 0, size: 100 }),
          api.roles.list(),
        ]);
        setUsers(usersRes.content || []);
        setRoles(rolesRes);
        if (rolesRes.length > 0 && !inviteRole) {
          setInviteRole(rolesRes.find((r) => r.name !== 'admin')?.name ?? rolesRes[0].name);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load');
        setUsers([]);
        setRoles([]);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [tenantId]);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setInviteError('');
    if (!tenantId || !inviteRole) return;
    if (invitePassword.length < 8) {
      setInviteError('Password must be at least 8 characters');
      return;
    }
    setInviting(true);
    try {
      await api.users.create({
        tenantId,
        email: inviteEmail.trim(),
        password: invitePassword,
        roleName: inviteRole,
      });
      setShowInvite(false);
      setInviteEmail('');
      setInvitePassword('');
      const res = await api.users.list({ page: 0, size: 100 });
      setUsers(res.content || []);
    } catch (e) {
      setInviteError(e instanceof Error ? e.message : 'Failed to invite user');
    } finally {
      setInviting(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (roleLabels[u.role] ?? u.role).toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 flex items-center justify-center min-h-[200px]">
          <Spinner className="w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 space-y-6">
        {error && (
          <div className="p-3 bg-destructive/10 text-destructive rounded-lg">{error}</div>
        )}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Team</h1>
            <p className="text-muted-foreground mt-1">
              Invite users and assign them to roles from the existing role set
            </p>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setShowInvite(true)}
          >
            <UserPlus className="w-4 h-4" />
            Invite user
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by email or role..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="p-4 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{user.email}</p>
                  <span className="text-sm px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    {roleLabels[user.role] ?? user.role}
                  </span>
                </div>
              </div>
            </Card>
          ))}
          {filteredUsers.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-4">
                {users.length === 0
                  ? 'No users yet. Invite your first team member.'
                  : 'No users match your search.'}
              </p>
              {users.length === 0 && (
                <Button
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => setShowInvite(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Invite user
                </Button>
              )}
            </Card>
          )}
        </div>
      </div>

      <Dialog open={showInvite} onOpenChange={setShowInvite}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite user to a role</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleInvite} className="space-y-4">
            {inviteError && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded">{inviteError}</div>
            )}
            <div>
              <label className="text-sm font-medium block mb-1">Email</label>
              <Input
                type="email"
                placeholder="user@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
                disabled={inviting}
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Temporary password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={invitePassword}
                onChange={(e) => setInvitePassword(e.target.value)}
                minLength={8}
                required
                disabled={inviting}
              />
              <p className="text-xs text-muted-foreground mt-1">Share this with the user so they can sign in.</p>
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Role</label>
              <select
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                required
                disabled={inviting}
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.name}>
                    {roleLabels[r.name] ?? r.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground mt-1">
                Assign from existing roles. Only admins can invite users.
              </p>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowInvite(false)} disabled={inviting}>
                Cancel
              </Button>
              <Button type="submit" disabled={inviting}>
                {inviting ? <Spinner className="w-4 h-4" /> : 'Invite'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
