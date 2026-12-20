import "./globals.css";

export const metadata = {
  title: "Afrisabi — Free African Research",
  description:
    "A simple library for free African research. Search and filter free full-text African papers, theses and journals by topic.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
