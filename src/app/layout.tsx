import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UROS | Servicios industriales",
  description:
    "Soluciones especializadas para la industria: limpieza de fosas, equipos Vactor, desazolve, trampas de grasa y plantas de tratamiento.",
  icons: {
    icon: "/images/uros-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={montserrat.variable}>{children}</body>
    </html>
  );
}
