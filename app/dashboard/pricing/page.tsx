'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Calendar,
  DollarSign,
  Percent,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface PricingRule {
  id: string;
  name: string;
  property: string;
  ruleType: 'base' | 'seasonal' | 'weekend' | 'holiday' | 'discount';
  startDate: string;
  endDate: string;
  price?: number;
  percentage?: number;
  minNights?: number;
  active: boolean;
}

const mockPricingRules: PricingRule[] = [
  {
    id: '1',
    name: 'Base Rate - Oceanview',
    property: 'Oceanview Villa',
    ruleType: 'base',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    price: 350,
    active: true,
  },
  {
    id: '2',
    name: 'Summer Season Premium',
    property: 'Oceanview Villa',
    ruleType: 'seasonal',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    percentage: 25,
    active: true,
  },
  {
    id: '3',
    name: 'Weekend Surcharge',
    property: 'Mountain Cabin',
    ruleType: 'weekend',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    percentage: 15,
    active: true,
  },
  {
    id: '4',
    name: 'Holiday Season',
    property: 'Urban Penthouse',
    ruleType: 'holiday',
    startDate: '2024-12-15',
    endDate: '2024-12-31',
    percentage: 30,
    active: true,
  },
  {
    id: '5',
    name: 'Long Stay Discount',
    property: 'Mountain Cabin',
    ruleType: 'discount',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    percentage: -10,
    minNights: 7,
    active: true,
  },
];

const promoCodes = [
  {
    id: '1',
    code: 'SUMMER2024',
    discount: 20,
    maxUses: 50,
    usesRemaining: 35,
    expiryDate: '2024-08-31',
    active: true,
  },
  {
    id: '2',
    code: 'WELCOME10',
    discount: 10,
    maxUses: -1,
    usesRemaining: -1,
    expiryDate: '2024-12-31',
    active: true,
  },
  {
    id: '3',
    code: 'EXPIRED2024',
    discount: 15,
    maxUses: 100,
    usesRemaining: 0,
    expiryDate: '2024-02-28',
    active: false,
  },
];

export default function PricingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingRule, setEditingRule] = useState<PricingRule | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);

  const filteredRules = mockPricingRules.filter(
    (rule) =>
      rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rule.property.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pricing Management</h1>
            <p className="text-muted-foreground mt-2">
              Manage rates, discounts, and promotional codes
            </p>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setShowNewForm(true)}
          >
            <Plus className="w-4 h-4" />
            New Pricing Rule
          </Button>
        </div>

        <Tabs defaultValue="rules" className="w-full">
          <TabsList>
            <TabsTrigger value="rules">Pricing Rules</TabsTrigger>
            <TabsTrigger value="promos">Promo Codes</TabsTrigger>
            <TabsTrigger value="calculator">Price Calculator</TabsTrigger>
          </TabsList>

          {/* Pricing Rules Tab */}
          <TabsContent value="rules" className="space-y-6">
            {/* Search */}
            <Card className="p-4">
              <Input
                placeholder="Search pricing rules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Card>

            {/* Rules Table */}
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Valid Period</TableHead>
                    <TableHead>Adjustment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>{rule.property}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-sm">
                          {rule.ruleType}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {rule.startDate} to {rule.endDate}
                      </TableCell>
                      <TableCell>
                        {rule.price && (
                          <span className="font-semibold">${rule.price}</span>
                        )}
                        {rule.percentage && (
                          <span className="font-semibold text-green-600">
                            {rule.percentage > 0 ? '+' : ''}{rule.percentage}%
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {rule.active ? (
                          <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-sm">
                            Active
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-50 text-gray-700 rounded text-sm">
                            Inactive
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Promo Codes Tab */}
          <TabsContent value="promos" className="space-y-6">
            <div className="flex justify-end mb-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Plus className="w-4 h-4" />
                Create Promo Code
              </Button>
            </div>

            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Max Uses</TableHead>
                    <TableHead>Uses Remaining</TableHead>
                    <TableHead>Expires</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {promoCodes.map((code) => (
                    <TableRow key={code.id}>
                      <TableCell className="font-medium">{code.code}</TableCell>
                      <TableCell>
                        <span className="font-semibold text-green-600">
                          -{code.discount}%
                        </span>
                      </TableCell>
                      <TableCell>
                        {code.maxUses === -1 ? 'Unlimited' : code.maxUses}
                      </TableCell>
                      <TableCell>
                        {code.usesRemaining === -1
                          ? 'Unlimited'
                          : code.usesRemaining}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {code.expiryDate}
                      </TableCell>
                      <TableCell>
                        {code.active ? (
                          <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-sm">
                            Active
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-50 text-gray-700 rounded text-sm">
                            Expired
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Price Calculator Tab */}
          <TabsContent value="calculator" className="space-y-6">
            <Card className="p-6 max-w-2xl">
              <h2 className="text-lg font-semibold mb-6">Calculate Final Price</h2>
              <div className="space-y-4">
                <div>
                  <Label>Property</Label>
                  <Select defaultValue="oceanview">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oceanview">Oceanview Villa</SelectItem>
                      <SelectItem value="mountain">Mountain Cabin</SelectItem>
                      <SelectItem value="urban">Urban Penthouse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Check-In Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Check-Out Date</Label>
                    <Input type="date" />
                  </div>
                </div>

                <div>
                  <Label>Promo Code (Optional)</Label>
                  <Input placeholder="Enter promo code" />
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Calculate Price
                </Button>

                <div className="mt-6 space-y-2 border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Rate</span>
                    <span className="font-medium">$350/night</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">7 nights</span>
                    <span className="font-medium">$2,450</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Seasonal Adjustment (+25%)</span>
                    <span className="font-medium">+$612.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes (10%)</span>
                    <span className="font-medium">$306.25</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>Total Price</span>
                    <span className="text-primary">$3,368.75</span>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
