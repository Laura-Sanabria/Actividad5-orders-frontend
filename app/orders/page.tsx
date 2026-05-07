'use client';
import { useEffect, useState } from 'react';
import DataGrid, { Column, Paging, Sorting } from 'devextreme-react/data-grid';
import { getOrders } from '@/services/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await getOrders(1, 50);
      setOrders(response.data.data || []);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  if (loading) return <div>Cargando pedidos...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Listado de Pedidos</h1>
      <DataGrid dataSource={orders} showBorders={true} rowAlternationEnabled={true}>
        <Paging defaultPageSize={10} />
        <Sorting mode="multiple" />
        <Column dataField="id" caption="ID" width={70} />
        <Column dataField="orderNumber" caption="Número" />
        <Column dataField="orderDate" caption="Fecha" dataType="date" />
        <Column dataField="totalAmount" caption="Total" dataType="number" format="currency" />
      </DataGrid>
    </div>
  );
}