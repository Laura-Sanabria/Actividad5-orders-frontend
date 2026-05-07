import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Orders Platform - Actividad 5',
  description: 'Gestión de pedidos con Next.js y DevExtreme',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav className="bg-blue-600 text-white p-4">
          <div className="container mx-auto flex gap-6">
            <Link href="/" className="hover:underline">Dashboard</Link>
            <Link href="/orders" className="hover:underline">Pedidos</Link>
            <Link href="/products" className="hover:underline">Productos</Link>
          </div>
        </nav>
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}