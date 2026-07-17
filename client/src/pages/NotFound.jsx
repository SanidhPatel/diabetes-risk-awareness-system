import { useNavigate } from "react-router-dom";
import GradientButton from "../components/ui/GradientButton";
import Logo from "../components/common/Logo";

// 404 page.
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6" style={{ background: "var(--c-background)" }}>
      <div className="animate-scale-in flex flex-col items-center">
        <Logo />
        <h1 className="text-8xl mt-8 gradient-text">404</h1>
        <h2 className="text-2xl mt-2">Page not found</h2>
        <p className="mt-2 mb-6" style={{ color: "var(--c-text-muted)" }}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <GradientButton onClick={() => navigate("/")}>Back to Dashboard</GradientButton>
      </div>
    </div>
  );
}
