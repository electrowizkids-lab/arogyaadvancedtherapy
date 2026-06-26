import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Admin, getToken, setToken } from "@/lib/api";

export const Route = createFileRoute("/admin/")({
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getToken()) navigate({ to: "/admin/dashboard" });
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { token } = await Admin.login(username.trim(), password);
      setToken(token);
      toast.success("Signed in");
      navigate({ to: "/admin/dashboard" });
    } catch (err: any) {
      toast.error(err?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen grid place-items-center bg-gradient-to-b from-ivory to-background px-5 py-16">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md p-8 md:p-10 rounded-3xl bg-card border border-border shadow-[var(--shadow-elegant)] animate-fade-up"
      >
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-primary/10 text-primary grid place-items-center">
            <Lock className="size-5" />
          </div>
          <div>
            <h1 className="font-serif text-2xl">Admin sign in</h1>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Aarogya Clinic
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="u">Username</Label>
            <Input id="u" autoFocus value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="p">Password</Label>
            <Input id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
        </div>

        <Button type="submit" variant="coral" size="lg" className="w-full rounded-full mt-7" disabled={loading}>
          {loading ? (<><Loader2 className="size-4 animate-spin" /> Signing in…</>) : "Sign in"}
        </Button>

        <p className="mt-5 text-xs text-muted-foreground text-center">
          Restricted area · authorised staff only.
        </p>
      </form>
    </section>
  );
}
