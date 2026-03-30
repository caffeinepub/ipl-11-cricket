import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiGoogle } from "react-icons/si";
import { toast } from "sonner";
import { useShop } from "../context/ShopContext";

export default function LoginModal() {
  const { loginModalOpen, setLoginModalOpen, login, signup } = useShop();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    if (mode === "login") {
      const ok = login(email, password);
      if (ok) {
        toast.success("Welcome back!");
        setLoginModalOpen(false);
        reset();
      } else {
        setError("Invalid email or password. Please sign up first.");
      }
    } else {
      if (!name.trim()) {
        setError("Please enter your name.");
        setLoading(false);
        return;
      }
      signup(name, email, password);
      toast.success(`Welcome to Brjwasi, ${name}!`);
      setLoginModalOpen(false);
      reset();
    }
    setLoading(false);
  };

  return (
    <Dialog open={loginModalOpen} onOpenChange={setLoginModalOpen}>
      <DialogContent
        className="max-w-sm p-0 overflow-hidden border-0 shadow-2xl"
        data-ocid="login.modal"
      >
        {/* Header */}
        <div className="bg-shop-blue px-6 pt-8 pb-6 text-center relative">
          <button
            type="button"
            onClick={() => setLoginModalOpen(false)}
            className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors"
            data-ocid="login.close_button"
          >
            <X className="w-5 h-5" />
          </button>
          <p className="text-white/70 text-xs uppercase tracking-widest mb-1">
            Brjwasi
          </p>
          <h2 className="text-2xl font-extrabold text-white uppercase">
            {mode === "login" ? "WELCOME BACK" : "CREATE ACCOUNT"}
          </h2>
          <p className="text-white/60 text-sm mt-1">
            {mode === "login"
              ? "Sign in to your account"
              : "Join Brjwasi today"}
          </p>
        </div>

        {/* Form */}
        <div className="px-6 py-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <Label
                  htmlFor="name"
                  className="text-xs font-semibold text-gray-600 uppercase"
                >
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1"
                  data-ocid="login.name_input"
                />
              </div>
            )}
            <div>
              <Label
                htmlFor="email"
                className="text-xs font-semibold text-gray-600 uppercase"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="mt-1"
                data-ocid="login.input"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="text-xs font-semibold text-gray-600 uppercase"
                >
                  Password
                </Label>
                {mode === "login" && (
                  <button
                    type="button"
                    className="text-xs text-shop-orange hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="mt-1"
                data-ocid="login.password_input"
              />
            </div>

            {error && (
              <p
                className="text-xs text-destructive"
                data-ocid="login.error_state"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-shop-orange hover:opacity-90 text-white font-bold uppercase tracking-wide rounded-full"
              data-ocid="login.submit_button"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                  ? "LOG IN"
                  : "CREATE ACCOUNT"}
            </Button>
          </form>

          {/* Social */}
          <div className="mt-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground">
                or continue with
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-2 border border-border rounded-lg py-2 text-sm hover:bg-secondary transition-colors"
              >
                <SiGoogle className="w-4 h-4 text-red-500" />
                Google
              </button>
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-2 border border-border rounded-lg py-2 text-sm hover:bg-secondary transition-colors"
              >
                <SiFacebook className="w-4 h-4 text-blue-600" />
                Facebook
              </button>
            </div>
          </div>

          {/* Toggle */}
          <p className="text-center text-sm text-muted-foreground mt-5">
            {mode === "login"
              ? "Don't have an account? "
              : "Already have an account? "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setError("");
              }}
              className="text-shop-blue font-semibold hover:underline"
              data-ocid="login.toggle_button"
            >
              {mode === "login" ? "Create Account" : "Sign In"}
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
