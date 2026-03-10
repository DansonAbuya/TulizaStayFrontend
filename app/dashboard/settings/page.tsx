'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Lock,
  Bell,
  Globe,
  Save,
  LogOut,
  Download,
  Trash2,
} from 'lucide-react';
import { useAuth } from '@/app/contexts/auth-context';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: 'TulizaStay Properties',
  });
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    bookingAlerts: true,
    paymentReminders: true,
  });

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-2">
            Manage your account and preferences
          </p>
        </div>

        {/* Profile Section */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            Profile Information
          </h2>

          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              <Button variant="outline">Change Avatar</Button>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Full Name
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Email Address
                </label>
                <Input
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="your@email.com"
                  type="email"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-foreground block mb-2">
                  Company/Organization
                </label>
                <Input
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  placeholder="Company name"
                />
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </Card>

        {/* Security Section */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Security
          </h2>

          <div className="space-y-4">
            <Button variant="outline" className="w-full justify-start gap-2">
              <Lock className="w-4 h-4" />
              Change Password
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              Enable Two-Factor Authentication
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              View Login History
            </Button>
          </div>
        </Card>

        {/* Notifications Section */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </h2>

          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between p-3 border border-border rounded-lg"
              >
                <label className="text-sm font-medium text-foreground">
                  {key === 'emailNotifications'
                    ? 'Email Notifications'
                    : key === 'pushNotifications'
                      ? 'Push Notifications'
                      : key === 'bookingAlerts'
                        ? 'Booking Alerts'
                        : 'Payment Reminders'}
                </label>
                <Switch
                  checked={value}
                  onChange={(checked) =>
                    setNotifications({
                      ...notifications,
                      [key]: checked,
                    })
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Data Section */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Data & Privacy
          </h2>

          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-2">
              <Download className="w-4 h-4" />
              Download My Data
            </Button>
            <p className="text-xs text-muted-foreground px-3">
              Download all your data in JSON format
            </p>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 border-destructive/50">
          <h2 className="text-xl font-semibold text-destructive mb-4">
            Danger Zone
          </h2>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-foreground font-medium mb-2">
                Delete Account
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                Permanently delete your account and all associated data. This action cannot
                be undone.
              </p>
              <Button
                variant="outline"
                className="text-destructive hover:text-destructive gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete Account
              </Button>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-sm text-foreground font-medium mb-2">Logout</p>
              <p className="text-xs text-muted-foreground mb-3">
                Sign out from this device
              </p>
              <Button
                variant="outline"
                className="gap-2"
                onClick={logout}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
