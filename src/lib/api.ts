// Hostinger PHP REST API client
// Set VITE_HOSTINGER_API_URL in your environment (e.g. https://aarogyaclinic.in/api)

export const API_BASE =
  (import.meta.env.VITE_HOSTINGER_API_URL as string | undefined)?.replace(/\/$/, "") ||
  "";

const TOKEN_KEY = "aarogya_admin_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}
export function setToken(token: string): void {
  if (typeof window !== "undefined") window.localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken(): void {
  if (typeof window !== "undefined") window.localStorage.removeItem(TOKEN_KEY);
}

type Options = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  auth?: boolean;
  query?: Record<string, string | number | undefined | null>;
};

export async function api<T = unknown>(path: string, opts: Options = {}): Promise<T> {
  if (!API_BASE) {
    throw new Error(
      "API not configured. Set VITE_HOSTINGER_API_URL to your Hostinger API base URL.",
    );
  }
  const { method = "GET", body, auth = false, query } = opts;

  const qs = query
    ? "?" +
      Object.entries(query)
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join("&")
    : "";

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth) {
    const t = getToken();
    if (!t) throw new Error("Not signed in.");
    headers["Authorization"] = `Bearer ${t}`;
  }

  const res = await fetch(`${API_BASE}${path}${qs}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let json: any = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* ignore */
  }

  if (!res.ok) {
    const msg = json?.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return json as T;
}

// ---------- Typed helpers ----------

export type Appointment = {
  id: number;
  confirmation_code: string;
  service_type: "in_clinic" | "home_visit" | "online";
  condition_name: string | null;
  symptoms: string | null;
  preferred_date: string;
  preferred_time: string;
  full_name: string;
  phone: string;
  email: string;
  age: number | null;
  gender: "male" | "female" | "other" | null;
  city: string | null;
  address: string | null;
  previous_treatment: 0 | 1;
  referral_source: string | null;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
};

export type Slot = {
  id: number;
  slot_date: string;
  slot_time: string;
  service_type: "in_clinic" | "home_visit" | "online" | "any";
  capacity: number;
  is_available: 0 | 1;
  created_at: string;
};

export const Appointments = {
  create: (data: Record<string, unknown>) =>
    api<{ id: number; confirmation: string }>("/appointments.php", {
      method: "POST",
      body: data,
    }),
  list: (q?: { status?: string; q?: string }) =>
    api<{ appointments: Appointment[] }>("/appointments.php", { auth: true, query: q }),
  update: (id: number, data: Partial<Pick<Appointment, "status" | "admin_notes">>) =>
    api<{ ok: true }>("/appointments.php", { method: "PATCH", auth: true, body: { id, ...data } }),
  remove: (id: number) =>
    api<{ ok: true }>("/appointments.php", { method: "DELETE", auth: true, query: { id } }),
};

export const Slots = {
  list: (q?: { from?: string; to?: string; service_type?: string }) =>
    api<{ slots: Slot[] }>("/slots.php", { query: q }),
  create: (data: Partial<Slot>) =>
    api<{ ok: true; id: number }>("/slots.php", { method: "POST", auth: true, body: data }),
  update: (id: number, data: Partial<Pick<Slot, "capacity" | "is_available">>) =>
    api<{ ok: true }>("/slots.php", { method: "PATCH", auth: true, body: { id, ...data } }),
  remove: (id: number) =>
    api<{ ok: true }>("/slots.php", { method: "DELETE", auth: true, query: { id } }),
};

// Lightweight fetcher matching the simple get-slots.php wrapper
// Response shape: { success, count, data: [{ id, slot_time, duration_minutes }] }
export type SimpleSlot = { id: number; slot_time: string; duration_minutes?: number };

export async function fetchAvailableSlots(): Promise<SimpleSlot[]> {
  if (!API_BASE) throw new Error("API not configured");
  const res = await fetch(`${API_BASE}/get-slots.php`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!json?.success) throw new Error(json?.message || "Failed to load slots");
  return (json.data ?? []) as SimpleSlot[];
}

// Confirm a selected slot and create the appointment record in MySQL.
// Matches php-api/confirm-appointment.php
export type ConfirmAppointmentInput = {
  slot_id: number;
  full_name: string;
  phone: string;
  email: string;
  service_type?: "in_clinic" | "home_visit" | "online";
  condition?: string | null;
  symptoms?: string | null;
  age?: number | null;
  gender?: "male" | "female" | "other" | null;
  city?: string | null;
  address?: string | null;
  previous_treatment?: boolean;
  referral_source?: string | null;
};

export type ConfirmAppointmentResponse = {
  success: true;
  id: number;
  confirmation: string;
  slot_time: string;
};

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function confirmAppointment(
  input: ConfirmAppointmentInput,
): Promise<ConfirmAppointmentResponse> {
  if (!API_BASE) throw new Error("API not configured");
  const res = await fetch(`${API_BASE}/confirm-appointment.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    const msg = json?.message || `Booking failed (${res.status})`;
    throw new ApiError(msg, res.status);
  }
  return json as ConfirmAppointmentResponse;
}

export const Admin = {
  login: (username: string, password: string) =>
    api<{ token: string; user: { id: number; username: string; full_name: string | null } }>(
      "/admin-login.php",
      { method: "POST", body: { username, password } },
    ),
};
