import "./themes.css";
import "./globals.css";

// Each language needs its own <html>, because Arabic is read from the right.
// So the <html> is not here, it is in components/Portfolio.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
