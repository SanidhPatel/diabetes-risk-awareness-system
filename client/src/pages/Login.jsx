import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import { HeartPulse, ShieldCheck, Activity } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import GradientButton from "../components/ui/GradientButton";
import Logo from "../components/common/Logo";

// Login + Register page (toggles between the two modes).
export default function Login() {
  const { login, register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();

  const isRegister = mode === "register";

  const onSubmit = async (data) => {
    setError("");
    try {
      if (isRegister) await registerUser(data);
      else await login(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--c-background)" }}>
      {/* Left brand panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white relative overflow-hidden"
        style={{ background: "var(--gradient-brand)" }}
      >
        <Logo showText={false} size={44} />
        <div className="animate-slide-up">
          <h1 className="text-4xl text-white leading-tight" style={{ color: "#fff" }}>
            Understand your<br />diabetes risk early.
          </h1>
          <p className="mt-4 text-white/80 max-w-md">
            A wearable-supported machine learning system that turns your health
            data into clear, personalised awareness.
          </p>
          <div className="mt-10 flex flex-col gap-4">
            <Feature icon={Activity} text="ML-powered risk prediction" />
            <Feature icon={HeartPulse} text="Works with any smartwatch" />
            <Feature icon={ShieldCheck} text="Personalised recommendations" />
          </div>
        </div>
        <p className="text-white/60 text-sm">For awareness only - not a medical diagnosis.</p>
        {/* Decorative floating circle */}
        <div
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full animate-float"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-scale-in">
          <div className="lg:hidden mb-8 flex justify-center"><Logo /></div>

          <h2 className="text-3xl mb-1">{isRegister ? "Create account" : "Welcome back"}</h2>
          <p className="mb-6" style={{ color: "var(--c-text-muted)" }}>
            {isRegister ? "Start your awareness journey." : "Log in to continue."}
          </p>

          {error && <Alert severity="error" className="mb-4">{error}</Alert>}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {isRegister && (
              <TextField label="Full name" fullWidth {...register("name", { required: true })} />
            )}
            <TextField label="Email" type="email" fullWidth {...register("email", { required: true })} />
            <TextField label="Password" type="password" fullWidth {...register("password", { required: true })} />

            <GradientButton type="submit" fullWidth disabled={isSubmitting} sx={{ py: 1.2, mt: 1 }}>
              {isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Log in"}
            </GradientButton>
          </form>

          <p className="mt-6 text-center" style={{ color: "var(--c-text-muted)" }}>
            {isRegister ? "Already have an account?" : "New here?"}{" "}
            <button
              className="font-semibold"
              style={{ color: "var(--c-primary)" }}
              onClick={() => { setMode(isRegister ? "login" : "register"); setError(""); }}
            >
              {isRegister ? "Log in" : "Create one"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl" style={{ background: "rgba(255,255,255,0.15)" }}>
        <Icon size={20} />
      </div>
      <span className="text-white/90">{text}</span>
    </div>
  );
}
