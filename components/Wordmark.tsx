import wordmark from "@/components/aset/wordmark.svg";

// Tulisan "Jentara Sena mengabdi" dari panduan desain. Warnanya diatur lewat className (bg-...).
export default function Wordmark({ className = "bg-tinta" }: { className?: string }) {
  return <span role="img" aria-label="Jentarasena mengabdi" className={`wordmark block ${className}`} style={{ "--wm": `url(${wordmark.src})` } as React.CSSProperties} />;
}
