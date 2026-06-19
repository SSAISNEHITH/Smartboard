import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import logo from "../assets/logo.png";
import { ArrowLeft, Eye } from "lucide-react";
import { useToast } from "../hooks/use-toast";

function ViewLogin() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const stored = localStorage.getItem("tst_user");

    if (!stored) {
      toast({
        title: "No account found.",
        variant: "destructive",
      });
      return;
    }

    const user = JSON.parse(stored);

    if (user.phone === phone && user.viewPassword === password) {
      localStorage.setItem(
        "tst_session",
        JSON.stringify({
          mode: "view",
          user,
        })
      );

      toast({
        title: "View-only mode activated",
      });

      navigate("/explorer");
    } else {
      toast({
        title: "Invalid phone or password",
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
            View Only Login
          </h1>

          <p className="text-sm text-muted-foreground">
            Browse content without editing
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>

            <Input
              id="phone"
              placeholder="9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">View-Only Password</Label>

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
            variant="secondary"
            onClick={handleLogin}
          >
            <Eye className="mr-2 h-4 w-4" />
            View Content
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Need full access?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-primary hover:underline"
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}

export default ViewLogin;