export const metadata = {
  title: "Cybersecurity News Digest",
  description: "Readers asked for hands-on tools mentioned in our coverage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
