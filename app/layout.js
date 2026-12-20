import "./globals.css";

export const metadata = {
  title: "Afrisabi — Free African Research",
  description:
    "A free library for African research, 1987 to today. Tap a country on the map, pick a topic, read free full-text papers, theses and journals.",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen flex flex-col">
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}",
          }}
        />
      </body>
    </html>
  );
}
