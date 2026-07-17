import Button from "@mui/material/Button";

// Premium gradient button built on MUI Button.
// Pass any MUI Button prop (onClick, type, disabled, startIcon, ...).
export default function GradientButton({ children, sx = {}, ...rest }) {
  return (
    <Button
      variant="contained"
      sx={{
        background: "var(--gradient-brand)",
        boxShadow: "var(--shadow-glow)",
        fontWeight: 600,
        borderRadius: "var(--radius-md)",
        transition: "transform var(--transition-base), box-shadow var(--transition-base)",
        "&:hover": { transform: "translateY(-2px)", boxShadow: "var(--shadow-lg)" },
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
