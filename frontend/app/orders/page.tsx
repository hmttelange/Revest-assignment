'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useAuth } from '@/lib/auth/auth-context';
import { createOrder, fetchOrdersClient, fetchProductsClient } from '@/lib/api/client';
import { Order, Product } from '@/lib/types/form-field.types';

export default function OrdersPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;
    Promise.all([fetchOrdersClient(), fetchProductsClient()])
      .then(([ordersData, productsData]) => {
        setOrders(ordersData);
        setProducts(productsData);
        if (productsData.length > 0) setProductId(productsData[0].id);
      })
      .catch((err) => setError(err.message))
      .finally(() => setPageLoading(false));
  }, [isAuthenticated]);

  const handleCreateOrder = async () => {
    setError(null);
    setSuccess(null);
    try {
      const order = await createOrder([{ productId, quantity }]);
      setSuccess(`Order ${order.orderNumber} created`);
      const updated = await fetchOrdersClient();
      setOrders(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create order');
    }
  };

  if (loading || pageLoading) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Stack spacing={3}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Create Order
        </Typography>
        <Stack spacing={2}>
          <TextField
            select
            label="Product"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            fullWidth
          >
            {products.map((p) => (
              <MenuItem key={p.id} value={p.id}>
                {p.name} — ${p.price} (stock: {p.stockQuantity})
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            inputProps={{ min: 1 }}
            fullWidth
          />
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}
          <Button variant="contained" onClick={handleCreateOrder}>
            Place Order
          </Button>
        </Stack>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Your Orders
        </Typography>
        {orders.length === 0 ? (
          <Typography color="text.secondary">No orders yet.</Typography>
        ) : (
          orders.map((order) => (
            <Box key={order.id} sx={{ mb: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="subtitle1">{order.orderNumber}</Typography>
              <Typography variant="body2">
                Created by: {order.createdByName} ({order.createdByEmail})
              </Typography>
              <Typography variant="body2">Status: {order.status}</Typography>
              <Typography variant="body2">Total: ${order.totalAmount}</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Items:{' '}
                {order.items
                  .map((i) => `${i.productName} x${i.quantity} ($${i.subtotal})`)
                  .join(', ')}
              </Typography>
            </Box>
          ))
        )}
      </Paper>
    </Stack>
  );
}
