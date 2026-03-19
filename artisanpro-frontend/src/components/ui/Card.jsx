export default function Card({ children, className = '', padding = 'p-6' }) {
  return (
    <div className={`bg-white rounded-card shadow-card border border-border-custom ${padding} ${className}`}>
      {children}
    </div>
  );
}
