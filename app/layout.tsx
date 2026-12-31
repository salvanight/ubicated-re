import React from "react";
export const metadata = { title: "Ubicated™ RE — Real Estate & Geo-Logistics", description: "Variante inmobiliaria de logística para corredores y empresas de bienes raíces: ubicación georreferenciada, inventario de propiedades y seguimiento de cierre." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body style={{ margin: 0, background: "#0d0d0f", color: "#f4f4f5", fontFamily: "system-ui, sans-serif" }}>{children}</body></html>;
}
