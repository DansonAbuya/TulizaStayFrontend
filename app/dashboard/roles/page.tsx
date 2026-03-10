'use client';

import { useCallback, useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { api } from '@/app/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';

interface Permission {
  id: number;
  code: string;
  label: string;
  description: string | null;
}

interface Role {
  id: number;
  name: string;
  permissions?: string[];
}

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [newRole, setNewRole] = useState('');
  const [selectedPermissionCodes, setSelectedPermissionCodes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editRoleId, setEditRoleId] = useState<number | null>(null);
  const [editPermissionCodes, setEditPermissionCodes] = useState<string[]>([]);
  const [savingPermissions, setSavingPermissions] = useState(false);

  const loadPermissions = useCallback(async () => {
    try {
      const data = await api.permissions.list();
      setPermissions(data);
    } catch {
      setPermissions([]);
    }
  }, []);

  const loadRoles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.roles.list();
      setRoles(data);
    } catch (err) {
      setError((err as Error).message || 'Failed to load roles');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPermissions();
  }, [loadPermissions]);

  useEffect(() => {
    loadRoles();
  }, [loadRoles]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRole.trim()) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await api.roles.create({
        name: newRole.trim(),
        permissionCodes: selectedPermissionCodes,
      });
      setNewRole('');
      setSelectedPermissionCodes([]);
      await loadRoles();
    } catch (err) {
      setError((err as Error).message || 'Failed to create role');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleCreatePermission = (code: string) => {
    setSelectedPermissionCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const openEditPermissions = (role: Role) => {
    setEditRoleId(role.id);
    setEditPermissionCodes(role.permissions ?? []);
  };

  const closeEditPermissions = () => {
    setEditRoleId(null);
    setEditPermissionCodes([]);
  };

  const toggleEditPermission = (code: string) => {
    setEditPermissionCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const saveRolePermissions = async () => {
    if (editRoleId == null) return;
    setSavingPermissions(true);
    setError(null);
    try {
      await api.roles.updatePermissions(editRoleId, {
        permissionCodes: editPermissionCodes,
      });
      await loadRoles();
      closeEditPermissions();
    } catch (err) {
      setError((err as Error).message || 'Failed to update permissions');
    } finally {
      setSavingPermissions(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Roles</h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Manage roles and attach rights (permissions) to them. Users get these rights when you assign them a role.
            </p>
          </div>
        </div>

        <form onSubmit={handleCreate} className="space-y-4 max-w-2xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="New role name (e.g. housekeeping_supervisor)"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              disabled={isSubmitting}
            />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add role'}
            </Button>
          </div>
          <div className="rounded-md border border-border p-3 space-y-2">
            <p className="text-sm font-medium text-foreground">Attach permissions to this role</p>
            <div className="flex flex-wrap gap-3">
              {permissions.length === 0 ? (
                <p className="text-sm text-muted-foreground">Loading permissions…</p>
              ) : (
                permissions.map((p) => (
                  <label
                    key={p.id}
                    className="flex items-center gap-2 cursor-pointer text-sm text-foreground"
                  >
                    <Checkbox
                      checked={selectedPermissionCodes.includes(p.code)}
                      onCheckedChange={() => toggleCreatePermission(p.code)}
                    />
                    <span>{p.label}</span>
                  </label>
                ))
              )}
            </div>
          </div>
        </form>

        {error && (
          <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="bg-card border border-border rounded-lg">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm font-medium text-foreground">Existing roles</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Click “Edit permissions” to add or revoke rights for a role.
            </p>
          </div>
          <div className="p-4">
            {isLoading ? (
              <p className="text-sm text-muted-foreground">Loading roles...</p>
            ) : roles.length === 0 ? (
              <p className="text-sm text-muted-foreground">No roles found yet.</p>
            ) : (
              <ul className="space-y-3">
                {roles.map((role) => (
                  <li
                    key={role.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-md border border-border px-3 py-2"
                  >
                    <span className="font-medium text-foreground shrink-0">{role.name}</span>
                    <div className="flex flex-wrap gap-1.5 flex-1">
                      {(role.permissions ?? []).length === 0 ? (
                        <span className="text-muted-foreground text-xs">No permissions</span>
                      ) : (
                        (role.permissions ?? []).map((code) => (
                          <span
                            key={code}
                            className="inline-flex rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                          >
                            {permissions.find((p) => p.code === code)?.label ?? code}
                          </span>
                        ))
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openEditPermissions(role)}
                    >
                      Edit permissions
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Available rights (permissions)</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              These are the rights you can attach to or revoke from roles.
            </p>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2 pr-4 font-medium text-foreground">Right</th>
                  <th className="py-2 pr-4 font-medium text-foreground hidden sm:table-cell">Description</th>
                </tr>
              </thead>
              <tbody>
                {permissions.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="py-2 text-muted-foreground">
                      Loading…
                    </td>
                  </tr>
                ) : (
                  permissions.map((p) => (
                    <tr key={p.id} className="border-b border-border/60">
                      <td className="py-2 pr-4 font-medium text-foreground">{p.label}</td>
                      <td className="py-2 pr-4 text-muted-foreground hidden sm:table-cell">
                        {p.description ?? p.code}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Dialog open={editRoleId != null} onOpenChange={(open) => !open && closeEditPermissions()}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit role permissions</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Add or revoke permissions for this role. Users with this role will have only the selected rights.
          </p>
          <div className="flex flex-wrap gap-3 py-2">
            {permissions.map((p) => (
              <label
                key={p.id}
                className="flex items-center gap-2 cursor-pointer text-sm text-foreground"
              >
                <Checkbox
                  checked={editPermissionCodes.includes(p.code)}
                  onCheckedChange={() => toggleEditPermission(p.code)}
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeEditPermissions} disabled={savingPermissions}>
              Cancel
            </Button>
            <Button onClick={saveRolePermissions} disabled={savingPermissions}>
              {savingPermissions ? 'Saving...' : 'Save permissions'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
