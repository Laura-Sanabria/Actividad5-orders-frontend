'use client';
import { useEffect, useState } from 'react';
import { getHealth, getOrders, getProducts } from '@/services/api';

export default function Dashboard() {
  const [apiStatus, setApiStatus] = useState<string>('Verificando...');
  const [ordersCount, setOrdersCount] = useState<number>(0);
  const [productsCount, setProductsCount] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const health = await getHealth();
        if (health.data.status === 'ok') setApiStatus('✅ Conectada');

        const orders = await getOrders(1, 100);
        setOrdersCount(orders.data.data?.length || 0);

        const products = await getProducts();
        setProductsCount(products.data.length || 0);
      } catch (error) {
        setApiStatus('❌ Error de conexión');
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold">Estado API</h2>
          <p className="text-2xl mt-2">{apiStatus}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold">Total Pedidos</h2>
          <p className="text-2xl mt-2">{ordersCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold">Total Productos</h2>
          <p className="text-2xl mt-2">{productsCount}</p>
        </div>
      </div>
    </div>
  );
}