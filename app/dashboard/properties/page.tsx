'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AddPropertyModal } from '@/components/modals/add-property-modal';
import { useAuth } from '@/app/contexts/auth-context';
import { api } from '@/app/lib/api-client';
import { Spinner } from '@/components/ui/spinner';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  MapPin,
  Users,
  DollarSign,
  Star,
} from 'lucide-react';

interface Property {
  id: string;
  name: string;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  status: 'active' | 'inactive';
}

export default function PropertiesPage() {
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setError('');
        const res = await api.properties.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const list = (res.content || []).map((p: { id: number; name: string; location?: string }) => ({
          id: String(p.id),
          name: p.name,
          location: p.location || '—',
          type: 'Property',
          bedrooms: 0,
          bathrooms: 0,
          price: 0,
          rating: 0,
          reviews: 0,
          image: '/logo.png',
          status: 'active' as const,
        }));
        setProperties(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load properties');
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchProperties();
    else setLoading(false);
  }, [tenantId]);

  const filteredProperties = properties.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 md:p-8 flex items-center justify-center min-h-[200px]">
          <Spinner className="w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {error && (
          <div className="p-3 bg-destructive/10 text-destructive rounded-lg">{error}</div>
        )}
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Properties</h1>
            <p className="text-muted-foreground mt-2">
              Manage your rental properties and listings
            </p>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="w-4 h-4" />
            Add Property
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search properties by name or location..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <p className="text-sm text-muted-foreground">No properties found yet.</p>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <Card
              key={property.id}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="h-40 bg-gradient-to-br from-primary via-background to-accent relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white/30">
                    {property.name.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                {/* Title & Status */}
                <div>
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-foreground">
                      {property.name}
                    </h3>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        property.status === 'active'
                          ? 'bg-green-500/10 text-green-700'
                          : 'bg-gray-500/10 text-gray-700'
                      }`}
                    >
                      {property.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {property.location}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(property.rating)
                            ? 'fill-accent text-accent'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {property.rating}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({property.reviews} reviews)
                  </span>
                </div>

                {/* Details */}
                <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-border">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-foreground">
                      {property.bedrooms}
                    </div>
                    <div className="text-xs text-muted-foreground">Bedrooms</div>
                  </div>
                  <div className="text-center border-l border-r border-border">
                    <div className="text-sm font-semibold text-foreground">
                      {property.bathrooms}
                    </div>
                    <div className="text-xs text-muted-foreground">Bathrooms</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-semibold text-primary">
                      ${property.price}
                    </div>
                    <div className="text-xs text-muted-foreground">/night</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Edit2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Edit</span>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Delete</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
        )}

        {filteredProperties.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              No properties found matching your search
            </p>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              onClick={() => setShowAddModal(true)}
            >
              <Plus className="w-4 h-4" />
              Create First Property
            </Button>
          </Card>
        )}

        {/* Modal */}
        <AddPropertyModal open={showAddModal} onOpenChange={setShowAddModal} />
      </div>
    </DashboardLayout>
  );
}
