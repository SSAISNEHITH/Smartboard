import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import logo from "../assets/logo.png";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useToast } from "../hooks/use-toast";



const plans = [
  { price: 100, period: "15 months", devices: 2 },
  { price: 149, period: "48 months", devices: 4 },
  { price: 200, period: "Lifetime", devices: 6 },
];

function SignUp() {
  const navigate = useNavigate();
  const { toast } = useToast();
 const [step, setStep] = useState("details");
  const [selectedPlan, setSelectedPlan] = useState(1);

  const [form, setForm] = useState({
    email: "",
    phone: "",
    otp: "",
    loginPassword: "",
    viewPassword: "",
    name: "",
    qualification: "",
    contact: "",
    profileImage: "",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const update = (key, value) =>
    setForm((p) => ({ ...p, [key]: value }));

  const sendOtp = () => {
    if (!form.phone || form.phone.length < 10) {
      toast({ title: "Enter valid phone number", variant: "destructive" });
      return;
    }
    setOtpSent(true);
    toast({ title: "OTP sent to " + form.phone });
  };

  const verifyOtp = () => {
    if (form.otp === "1234") {
      setOtpVerified(true);
      toast({ title: "Phone verified!" });
    } else {
      toast({ title: "Invalid OTP. Use 1234 for demo.", variant: "destructive" });
    }
  };

  const nextStep = () => {
    if (step === "details") {
      if (!form.email || !otpVerified) {
        toast({ title: "Complete email and phone verification", variant: "destructive" });
        return;
      }
      setStep("passwords");
    } else if (step === "passwords") {
      if (!form.loginPassword || !form.viewPassword) {
        toast({ title: "Set both passwords", variant: "destructive" });
        return;
      }
      if (form.loginPassword === form.viewPassword) {
        toast({ title: "Passwords must be different", variant: "destructive" });
        return;
      }
      setStep("plan");
    } else if (step === "plan") {
      setStep("profile");
    } else if (step === "profile") {
      if (!form.name) {
        toast({ title: "Enter your name", variant: "destructive" });
        return;
      }
      // Save to localStorage as demo
      const user = {
        ...form,
        plan: plans[selectedPlan],
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("tst_user", JSON.stringify(user));
      toast({ title: "Account created successfully!" });
      navigate("/explorer");
    }
  };

const steps = ["details", "passwords", "plan", "profile"];
  const stepIndex = steps.indexOf(step);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left branding */}
      <div className="hidden lg:flex w-1/3 gradient-navy items-center justify-center p-8">
        <div className="text-center space-y-6">
          <img src={logo} alt="Logo" width={80} height={80} className="mx-auto" />
          <h2 className="font-display text-3xl font-bold text-primary-foreground">
            Join Smart Teach
          </h2>
          <p className="text-primary-foreground/70">
            Create your account in 4 simple steps
          </p>
          <div className="flex justify-center gap-2 mt-8">
            {steps.map((s, i) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  i <= stepIndex ? "w-8 bg-primary" : "w-2 bg-primary-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          <button
            onClick={() =>
              stepIndex > 0 ? setStep(steps[stepIndex - 1]) : navigate("/")
            }
            className="flex items-center text-muted-foreground hover:text-foreground text-sm"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            {stepIndex > 0 ? "Back" : "Home"}
          </button>

          {step === "details" && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Create Your Account
              </h1>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex gap-2">
                  <Input
                    id="phone"
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    onClick={sendOtp}
                    disabled={otpSent && otpVerified}
                  >
                    {otpVerified ? <Check className="h-4 w-4" /> : "Send OTP"}
                  </Button>
                </div>
              </div>
              {otpSent && !otpVerified && (
                <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <div className="flex gap-2">
                    <Input
                      id="otp"
                      placeholder="1234"
                      value={form.otp}
                      onChange={(e) => update("otp", e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={verifyOtp}>Verify</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Demo: use OTP "1234"
                  </p>
                </div>
              )}
            </div>
          )}

          {step === "passwords" && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Set Up Passwords
              </h1>
              <p className="text-sm text-muted-foreground">
                Set two separate passwords — one for full access, one for view-only mode.
              </p>
              <div className="space-y-2">
                <Label htmlFor="loginPass">Login Password (Full Access)</Label>
                <Input
                  id="loginPass"
                  type="password"
                  placeholder="••••••••"
                  value={form.loginPassword}
                  onChange={(e) => update("loginPassword", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="viewPass">View-Only Password</Label>
                <Input
                  id="viewPass"
                  type="password"
                  placeholder="••••••••"
                  value={form.viewPassword}
                  onChange={(e) => update("viewPassword", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  This password allows others to view your content without editing.
                </p>
              </div>
            </div>
          )}

          {step === "plan" && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Choose Your Plan
              </h1>
              <div className="space-y-3">
                {plans.map((plan, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedPlan(i)}
                    className={`w-full p-4 rounded-xl border text-left transition-all ${
                      selectedPlan === i
                        ? "border-primary bg-primary/5 shadow-glow"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-display font-bold text-lg text-foreground">
                          ₹{plan.price}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {plan.period} • {plan.devices} Devices
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedPlan === i
                            ? "border-primary bg-primary"
                            : "border-muted-foreground"
                        }`}
                      >
                        {selectedPlan === i && (
                          <Check className="h-3 w-3 text-primary-foreground" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "profile" && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Setup Profile
              </h1>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="qualification">Qualification</Label>
                <Input
                  id="qualification"
                  placeholder="B.Ed, M.Sc, etc."
                  value={form.qualification}
                  onChange={(e) => update("qualification", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactInfo">Contact Info</Label>
                <Input
                  id="contactInfo"
                  placeholder="Additional contact details"
                  value={form.contact}
                  onChange={(e) => update("contact", e.target.value)}
                />
              </div>
            </div>
          )}

          <Button className="w-full" size="lg" onClick={nextStep}>
            {step === "profile" ? "Complete Setup" : "Continue"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SignUp;