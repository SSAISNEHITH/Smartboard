import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import logo from "../assets/logo.png";
import { ArrowLeft, LogIn } from "lucide-react";
import { useToast } from "../hooks/use-toast";

function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const stored = localStorage.getItem("tst_user");

    if (!stored) {
      toast({
        title: "No account found. Please sign up first.",
        variant: "destructive",
      });
      return;
    }

    const user = JSON.parse(stored);

    if (user.email === email && user.loginPassword === password) {
      localStorage.setItem(
        "tst_session",
        JSON.stringify({
          mode: "full",
          user,
        })
      );

      toast({
        title: `Welcome back, ${user.name}!`,
      });

      navigate("/explorer");
    } else {
      toast({
        title: "Invalid email or password",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-muted-foreground hover:text-foreground text-sm"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back
        </button>

        <div className="text-center space-y-3">
          <img
            src={logo}
            alt="Logo"
            width={56}
            height={56}
            className="mx-auto"
          />

          <h1 className="font-display text-2xl font-bold text-foreground">
            Login
          </h1>

          <p className="text-sm text-muted-foreground">
            Full access to your account
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>

            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleLogin}
          >
            <LogIn className="mr-2 h-4 w-4" />
            Login
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="text-primary hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;