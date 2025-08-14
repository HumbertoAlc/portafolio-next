import type { Metadata } from "next";
import "./globals.css";
import { Orbitron } from "next/font/google";
import Link from "next/link";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400"], // Prata solo tiene 400
});

export const metadata: Metadata = {
  title: "Humberto | UX/UI & Full Stack Developer",
  description: "Portafolio de Humberto, diseñador UX/UI y desarrollador full stack.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${orbitron.className} bg-white`}>
        {/* Navbar global solo con logo */}
        <header className="fixed top-0 w-full z-50 bg-white shadow p-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link href="/" className="font-bold text-xl">
  Humberto.DEV
</Link>
          </div>
        </header>

        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}