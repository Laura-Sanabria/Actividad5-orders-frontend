'use client';
import { useEffect, useState } from 'react';
import DataGrid, { Column, Paging } from 'devextreme-react/data-grid';
import { getProducts } from '@/services/api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await getProducts();
      setProducts(response.data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) return <div>Cargando productos...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Catálogo de Productos</h1>
      <DataGrid dataSource={products} showBorders={true}>
        <Paging defaultPageSize={10} />
        <Column dataField="id" caption="ID" width={70} />
        <Column dataField="productName" caption="Producto" />
        <Column dataField="unitPrice" caption="Precio" dataType="number" format="currency" />
        <Column dataField="package" caption="Empaque" />
      </DataGrid>
    </div>
  );
}