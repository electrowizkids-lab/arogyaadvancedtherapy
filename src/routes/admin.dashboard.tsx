import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, ClipboardList, LogOut, Plus, Search, Trash2, XCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Appointments,
  Slots,
  clearToken,
  getToken,
  type Appointment,
  type Slot,
} from "@/lib/api";

export const Route = createFileRoute("/admin/dashboard")({
  component: AdminDashboard,
});

const STATUS_VARIANT: Record<Appointment["status"], string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  cancelled: "bg-rose-100 text-rose-900 border-rose-200",
  completed: "bg-slate-100 text-slate-900 border-slate-200",
};

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!getToken()) navigate({ to: "/admin" });
  }, [navigate]);

  function logout() {
    clearToken();
    navigate({ to: "/admin" });
  }

  return (
    <section className="min-h-screen bg-ivory/40">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Aarogya Clinic</p>
            <h1 className="font-serif text-2xl">Admin Dashboard</h1>
          </div>
          <Button variant="outline" onClick={logout} className="rounded-full">
            <LogOut className="size-4" /> Sign out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 md:px-8 py-8">
        <Tabs defaultValue="bookings">
          <TabsList className="mb-6">
            <TabsTrigger value="bookings"><ClipboardList className="size-4 mr-2" /> Bookings</TabsTrigger>
            <TabsTrigger value="slots"><CalendarDays className="size-4 mr-2" /> Availability</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings"><BookingsPanel /></TabsContent>
          <TabsContent value="slots"><SlotsPanel /></TabsContent>
        </Tabs>
      </main>
    </section>
  );
}

// ---------------- Bookings ----------------

function BookingsPanel() {
  const [rows, setRows] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<string>("all");
  const [q, setQ] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await Appointments.list({
        status: status === "all" ? undefined : status,
        q: q || undefined,
      });
      setRows(data.appointments);
    } catch (e: any) {
      toast.error(e?.message ?? "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  async function updateStatus(id: number, next: Appointment["status"]) {
    try {
      await Appointments.update(id, { status: next });
      setRows((r) => r.map((x) => (x.id === id ? { ...x, status: next } : x)));
      toast.success(`Marked ${next}`);
    } catch (e: any) {
      toast.error(e?.message ?? "Update failed");
    }
  }

  async function remove(id: number) {
    if (!confirm("Delete this booking?")) return;
    try {
      await Appointments.remove(id);
      setRows((r) => r.filter((x) => x.id !== id));
      toast.success("Deleted");
    } catch (e: any) {
      toast.error(e?.message ?? "Delete failed");
    }
  }

  const counts = useMemo(() => {
    const c = { pending: 0, confirmed: 0, cancelled: 0, completed: 0 };
    rows.forEach((r) => (c[r.status]++));
    return c;
  }, [rows]);

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {(["pending","confirmed","completed","cancelled"] as const).map((s) => (
          <div key={s} className="p-4 rounded-2xl bg-card border border-border">
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{s}</p>
            <p className="font-serif text-3xl mt-1">{counts[s]}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-3 mb-4">
        <div className="flex-1 min-w-[220px]">
          <Label className="text-xs">Search</Label>
          <div className="relative">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} placeholder="Name, phone, email, code…" className="pl-9" />
          </div>
        </div>
        <div className="w-44">
          <Label className="text-xs">Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={load} variant="outline" className="rounded-full">Refresh</Button>
      </div>

      <div className="rounded-2xl bg-card border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-ivory/60 text-left">
              <tr>
                <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Code</th>
                <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Patient</th>
                <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Service</th>
                <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">When</th>
                <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="p-10 text-center text-muted-foreground"><Loader2 className="size-5 inline animate-spin" /> Loading…</td></tr>
              ) : rows.length === 0 ? (
                <tr><td colSpan={6} className="p-10 text-center text-muted-foreground">No bookings found.</td></tr>
              ) : rows.map((r) => (
                <tr key={r.id} className="border-t border-border align-top">
                  <td className="p-3 font-mono">{r.confirmation_code}</td>
                  <td className="p-3">
                    <div className="font-medium">{r.full_name}</div>
                    <div className="text-xs text-muted-foreground">{r.phone} · {r.email}</div>
                    {r.condition_name && <div className="text-xs mt-1">🩺 {r.condition_name}</div>}
                  </td>
                  <td className="p-3 capitalize">{r.service_type.replace("_", " ")}</td>
                  <td className="p-3">
                    <div>{new Date(r.preferred_date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div>
                    <div className="text-xs text-muted-foreground">{r.preferred_time}</div>
                  </td>
                  <td className="p-3">
                    <Badge className={`border ${STATUS_VARIANT[r.status]}`}>{r.status}</Badge>
                  </td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1.5 flex-wrap">
                      {r.status !== "confirmed" && (
                        <Button size="sm" variant="outline" className="rounded-full" onClick={() => updateStatus(r.id, "confirmed")}>
                          <CheckCircle2 className="size-3.5" /> Confirm
                        </Button>
                      )}
                      {r.status !== "completed" && (
                        <Button size="sm" variant="outline" className="rounded-full" onClick={() => updateStatus(r.id, "completed")}>
                          Done
                        </Button>
                      )}
                      {r.status !== "cancelled" && (
                        <Button size="sm" variant="outline" className="rounded-full" onClick={() => updateStatus(r.id, "cancelled")}>
                          <XCircle className="size-3.5" /> Cancel
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" className="rounded-full text-rose-600 hover:text-rose-700" onClick={() => remove(r.id)}>
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------- Slots ----------------

function SlotsPanel() {
  const [rows, setRows] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState(() => new Date().toISOString().slice(0, 10));
  const [to, setTo] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [newSlot, setNewSlot] = useState({
    slot_date: new Date().toISOString().slice(0, 10),
    slot_time: "10:00 AM",
    service_type: "any" as Slot["service_type"],
    capacity: 1,
    is_available: 1 as 0 | 1,
  });

  async function load() {
    setLoading(true);
    try {
      const data = await Slots.list({ from, to });
      setRows(data.slots);
    } catch (e: any) {
      toast.error(e?.message ?? "Failed to load slots");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function add() {
    try {
      await Slots.create(newSlot);
      toast.success("Slot saved");
      load();
    } catch (e: any) {
      toast.error(e?.message ?? "Save failed");
    }
  }

  async function toggle(s: Slot) {
    try {
      await Slots.update(s.id, { is_available: s.is_available ? 0 : 1 });
      setRows((rs) => rs.map((x) => x.id === s.id ? { ...x, is_available: (x.is_available ? 0 : 1) as 0 | 1 } : x));
    } catch (e: any) {
      toast.error(e?.message ?? "Update failed");
    }
  }

  async function remove(id: number) {
    if (!confirm("Delete this slot?")) return;
    try {
      await Slots.remove(id);
      setRows((rs) => rs.filter((x) => x.id !== id));
    } catch (e: any) {
      toast.error(e?.message ?? "Delete failed");
    }
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 p-6 rounded-2xl bg-card border border-border h-fit">
        <h3 className="font-serif text-xl">Add / update slot</h3>
        <p className="text-xs text-muted-foreground mt-1">Existing date+time+service combos will be upserted.</p>
        <div className="mt-5 space-y-3">
          <div>
            <Label className="text-xs">Date</Label>
            <Input type="date" value={newSlot.slot_date} onChange={(e) => setNewSlot({ ...newSlot, slot_date: e.target.value })} />
          </div>
          <div>
            <Label className="text-xs">Time</Label>
            <Input value={newSlot.slot_time} onChange={(e) => setNewSlot({ ...newSlot, slot_time: e.target.value })} placeholder="10:00 AM" />
          </div>
          <div>
            <Label className="text-xs">Service</Label>
            <Select value={newSlot.service_type} onValueChange={(v) => setNewSlot({ ...newSlot, service_type: v as Slot["service_type"] })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="in_clinic">In-clinic</SelectItem>
                <SelectItem value="home_visit">Home visit</SelectItem>
                <SelectItem value="online">Online</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Capacity</Label>
            <Input type="number" min={1} value={newSlot.capacity} onChange={(e) => setNewSlot({ ...newSlot, capacity: Math.max(1, Number(e.target.value || 1)) })} />
          </div>
          <Button variant="coral" className="rounded-full w-full" onClick={add}>
            <Plus className="size-4" /> Save slot
          </Button>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="flex flex-wrap items-end gap-3 mb-4">
          <div>
            <Label className="text-xs">From</Label>
            <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div>
            <Label className="text-xs">To</Label>
            <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <Button variant="outline" className="rounded-full" onClick={load}>Refresh</Button>
        </div>

        <div className="rounded-2xl bg-card border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-ivory/60 text-left">
                <tr>
                  <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Date</th>
                  <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Time</th>
                  <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Service</th>
                  <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Capacity</th>
                  <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Available</th>
                  <th className="p-3 font-mono text-xs uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} className="p-10 text-center text-muted-foreground"><Loader2 className="size-5 inline animate-spin" /> Loading…</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td colSpan={6} className="p-10 text-center text-muted-foreground">No slots in range.</td></tr>
                ) : rows.map((s) => (
                  <tr key={s.id} className="border-t border-border">
                    <td className="p-3">{new Date(s.slot_date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</td>
                    <td className="p-3">{s.slot_time}</td>
                    <td className="p-3 capitalize">{s.service_type.replace("_", " ")}</td>
                    <td className="p-3">{s.capacity}</td>
                    <td className="p-3">
                      <Badge className={`border ${s.is_available ? "bg-emerald-100 text-emerald-900 border-emerald-200" : "bg-rose-100 text-rose-900 border-rose-200"}`}>
                        {s.is_available ? "Open" : "Closed"}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Button size="sm" variant="outline" className="rounded-full mr-1.5" onClick={() => toggle(s)}>
                        {s.is_available ? "Close" : "Open"}
                      </Button>
                      <Button size="sm" variant="ghost" className="rounded-full text-rose-600 hover:text-rose-700" onClick={() => remove(s.id)}>
                        <Trash2 className="size-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
