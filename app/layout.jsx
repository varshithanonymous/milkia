import "./globals.css";

export const metadata = { 
  title: "Milkia",
  description: "Freshness every morning"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}