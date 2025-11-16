import "../styles/globals.css";

export const metadata = {
  title: "No-Code Portfolio Builder",
  description: "Modern, minimalist portfolio builder with conversational UI",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
