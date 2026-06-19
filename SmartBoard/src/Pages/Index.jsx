import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import heroImg from "../assets/hero-illustration.jpg";
import { Button } from "../components/ui/button";
import { UserPlus, LogIn, Eye } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Thrisual Smart Teach" width={40} height={40} />
            <span className="font-display font-bold text-xl text-foreground">
              Thrisual <span className="text-gradient">Smart Teach</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/login")}>
              Login
            </Button>
            <Button onClick={() => navigate("/signup")}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-28 pb-16 px-4">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Your Digital <br />
              <span className="text-gradient">Smart Teaching</span> <br />
              Platform
            </h1>

            <p className="text-lg text-muted-foreground max-w-md">
              Create, organize, and teach with an interactive smartboard. 1TB cloud storage,
              unlimited folders, and powerful topic boards.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="gradient-primary border-0 text-primary-foreground shadow-glow"
                onClick={() => navigate("/signup")}
              >
                <UserPlus className="mr-2 h-5 w-5" />
                Create Account
              </Button>

              <Button size="lg" variant="outline" onClick={() => navigate("/login")}>
                <LogIn className="mr-2 h-5 w-5" />
                Login
              </Button>

              <Button size="lg" variant="secondary" onClick={() => navigate("/view-login")}>
                <Eye className="mr-2 h-5 w-5" />
                View Only
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="rounded-2xl overflow-hidden shadow-glow">
              <img
                src={heroImg}
                alt="Smart teaching platform interface"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12 text-foreground">
            Everything You Need to Teach <span className="text-gradient">Smarter</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📁",
                title: "1TB Cloud Storage",
                desc: "Organize your content in unlimited folders with topic-based smartboards.",
              },
              {
                icon: "🖊️",
                title: "Interactive Smartboard",
                desc: "Touch & keyboard input with 356-line scrollable boards.",
              },
              {
                icon: "🔒",
                title: "Dual Password Security",
                desc: "Full access + view-only mode with separate passwords.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-background border border-border hover:shadow-glow transition-shadow"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Choose Your Plan
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { price: "₹100", period: "15 months", devices: 2 },
              { price: "₹149", period: "48 months", devices: 4 },
              { price: "₹200", period: "Lifetime", devices: 6 },
            ].map((plan, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border bg-card hover:shadow-glow"
              >
                <div className="text-center space-y-4">
                  <div className="text-4xl font-bold">{plan.price}</div>
                  <div className="text-sm text-muted-foreground">
                    {plan.period} • {plan.devices} Devices
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => navigate("/signup")}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="gradient-navy text-primary-foreground py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <img src={logo} alt="Logo" width={30} height={30} />
            <span className="font-semibold">Thrisual Smart Teach</span>
          </div>

          <p className="text-sm text-primary-foreground/60">
            © 2026 Thrisual Smart Teach. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;