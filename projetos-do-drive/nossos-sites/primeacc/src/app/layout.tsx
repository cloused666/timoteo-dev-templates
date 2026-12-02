// app/layout.tsx
import "./globals.scss";

export const metadata = {
  title: "PrimeAC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
