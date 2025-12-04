/** @format */

import "./globals.css";

export const metadata = {
  title: "Portafolio | Tu Nombre",
  description: "Desarrollador Frontend – React, Next.js, Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
