// Simple surface card. Uses the ".card" class from index.css.
export default function Card({ children, className = "", hover = false, ...rest }) {
  return (
    <div className={`card ${hover ? "card-hover" : ""} ${className}`} {...rest}>
      {children}
    </div>
  );
}
