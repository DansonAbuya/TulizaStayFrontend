// API Client for TulizaStay
// Designed to work with the Spring Boot REST API backend at /api/v1

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
  ? process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '')
  : 'http://localhost:8080';
const API_PREFIX = '/api/v1';

interface RequestOptions extends RequestInit {
  data?: unknown;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

async function apiCall<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const url = `${API_BASE_URL}${API_PREFIX}${endpoint}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const tenantId = typeof window !== 'undefined' ? localStorage.getItem('tuliza_tenant_id') : null;
  if (tenantId) {
    headers['X-Tenant-Id'] = tenantId;
  }

  const response = await fetch(url, {
    ...options,
    headers,
    body: options.data ? JSON.stringify(options.data) : undefined,
  });

  if (!response.ok) {
    if (response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('tuliza_user');
        window.location.href = '/';
      }
    }
    const text = await response.text();
    let message = text;
    let code: string | undefined;
    let tenantId: string | undefined;
    try {
      const err = JSON.parse(text);
      if (err?.code) code = err.code;
      if (err?.message) message = err.message;
      if (err?.tenantId) tenantId = err.tenantId;
    } catch {
      // not JSON
    }
    const error = new Error(message || `API Error: ${response.status}`) as Error & { code?: string; tenantId?: string };
    if (code) error.code = code;
    if (tenantId) error.tenantId = tenantId;
    throw error;
  }

  return response.json() as Promise<T>;
}

/** Extract content from PageResponse for list endpoints */
function list<T>(endpoint: string, params?: Record<string, string | number | undefined>): Promise<PageResponse<T>> {
  const entries = params
    ? Object.entries(params).filter(([, v]) => v !== undefined && v !== null)
    : [];
  const filtered: Record<string, string> = Object.fromEntries(
    entries.map(([k, v]) => [k, String(v)])
  );
  const search = Object.keys(filtered).length
    ? '?' + new URLSearchParams(filtered).toString()
    : '';
  return apiCall<PageResponse<T>>(endpoint + search);
}

export const api = {
  // Auth
  auth: {
    loginByEmail: (email: string, password: string, verificationCode?: string) =>
      apiCall<{
        userId: number;
        tenantId: string;
        role: string;
        permissions?: string[];
        accessToken: string;
        refreshToken: string;
      }>(
        '/auth/login-by-email',
        {
          method: 'POST',
          data: {
            email,
            password,
            ...(verificationCode ? { verificationCode } : {}),
          },
        }
      ),
    login: (tenantId: string, email: string, password: string, verificationCode?: string) =>
      apiCall<{
        userId: number;
        tenantId: string;
        role: string;
        permissions?: string[];
        accessToken: string;
        refreshToken: string;
      }>(
        '/auth/login',
        {
          method: 'POST',
          data: {
            tenantId,
            email,
            password,
            ...(verificationCode ? { verificationCode } : {}),
          },
        }
      ),
    changePassword: (tenantId: string, email: string, currentPassword: string, newPassword: string) =>
      apiCall<{
        userId: number;
        tenantId: string;
        role: string;
        permissions?: string[];
        accessToken: string;
        refreshToken: string;
      }>(
        '/auth/change-password',
        {
          method: 'POST',
          data: { tenantId, email, currentPassword, newPassword },
        }
      ),
    refresh: (refreshToken: string) =>
      apiCall<{ accessToken: string; refreshToken: string }>('/auth/refresh', {
        method: 'POST',
        data: { refreshToken },
      }),
  },

  // Tenants (public for login)
  tenants: {
    list: () => apiCall<Array<{ id: number; name: string; slug: string }>>('/tenants'),
    onboard: (data: { businessName: string; slug?: string; adminEmail: string; adminPassword: string }) =>
      apiCall<{ tenantId: number; tenantSlug: string; adminEmail: string; message: string }>(
        '/tenants/onboard',
        { method: 'POST', data }
      ),
  },

  // Users & Roles (tenant-scoped, admin invites users to roles)
  users: {
    list: (params?: { page?: number; size?: number }) =>
      list<{ id: number; email: string; role: string }>('/users', params as Record<string, string | number>),
    create: (data: { tenantId: string; email: string; password: string; roleName: string }) =>
      apiCall('/users', { method: 'POST', data }),
  },
  roles: {
    list: () =>
      apiCall<Array<{ id: number; name: string; permissions?: string[] }>>('/roles'),
    get: (id: number) =>
      apiCall<{ id: number; name: string; permissions: string[] }>(`/roles/${id}`),
    create: (data: { name: string; permissionCodes?: string[] }) =>
      apiCall<{ id: number; name: string; permissions: string[] }>('/roles', {
        method: 'POST',
        data: { name: data.name, permissionCodes: data.permissionCodes ?? [] },
      }),
    updatePermissions: (id: number, data: { permissionCodes: string[] }) =>
      apiCall<{ id: number; name: string; permissions: string[] }>(
        `/roles/${id}/permissions`,
        { method: 'PUT', data }
      ),
  },
  permissions: {
    list: () =>
      apiCall<Array<{ id: number; code: string; label: string; description: string | null }>>(
        '/permissions'
      ),
  },

  // Properties
  properties: {
    list: (params?: { tenantId?: string; page?: number; size?: number }) =>
      list<unknown>('/properties', params as Record<string, string | number>),
    get: (id: string) => apiCall(`/properties/${id}`),
    create: (data: unknown) => apiCall('/properties', { method: 'POST', data }),
  },

  // Reservations
  reservations: {
    list: (params?: { tenantId?: string; page?: number; size?: number }) =>
      list<unknown>('/reservations', params as Record<string, string | number>),
    get: (id: string) => apiCall(`/reservations/${id}`),
    create: (data: unknown) => apiCall('/reservations', { method: 'POST', data }),
    update: (id: string, data: unknown) =>
      apiCall(`/reservations/${id}`, { method: 'PUT', data }),
    checkIn: (id: string) => apiCall(`/reservations/${id}/check-in`, { method: 'POST' }),
    checkOut: (id: string) => apiCall(`/reservations/${id}/check-out`, { method: 'POST' }),
  },

  // Guests
  guests: {
    list: (params?: { tenantId?: string; page?: number; size?: number }) =>
      list<unknown>('/guests', params as Record<string, string | number>),
    get: (id: string) => apiCall(`/guests/${id}`),
    create: (data: unknown) => apiCall('/guests', { method: 'POST', data }),
  },

  // Invoices
  invoices: {
    list: (params?: { tenantId?: string; page?: number; size?: number }) =>
      list<unknown>('/invoices', params as Record<string, string | number>),
    get: (id: string) => apiCall(`/invoices/${id}`),
    create: (data: unknown) => apiCall('/invoices', { method: 'POST', data }),
  },

  // Payments
  payments: {
    list: (params?: { tenantId?: string; page?: number; size?: number }) =>
      list<unknown>('/payments', params as Record<string, string | number>),
    create: (data: unknown) => apiCall('/payments', { method: 'POST', data }),
  },

  // Tasks
  tasks: {
    list: (params?: { tenantId?: string; page?: number; size?: number }) =>
      list<unknown>('/tasks', params as Record<string, string | number>),
    create: (data: unknown) => apiCall('/tasks', { method: 'POST', data }),
    updateStatus: (id: string, status: string) =>
      apiCall(`/tasks/${id}/status`, { method: 'PATCH', data: { status } }),
  },

  // Reports
  reports: {
    occupancy: (tenantId: string, startDate: string, endDate: string) =>
      apiCall(
        `/reports/occupancy?tenantId=${encodeURIComponent(tenantId)}&start=${startDate}&end=${endDate}`
      ),
    revenue: (tenantId: string, startDate: string, endDate: string) =>
      apiCall(
        `/reports/revenue?tenantId=${encodeURIComponent(tenantId)}&start=${startDate}&end=${endDate}`
      ),
  },
};
