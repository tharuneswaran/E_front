import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Paper, TextField, Button, Card, CardContent, Typography } from '@mui/material';

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', feature: '' });
  const [editId, setEditId] = useState(null);

  const loadProducts = async () => {
    const res = await axios.get('http://localhost:5000/products');
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put('http://localhost:5000/products/' + editId, form);
      setEditId(null);
    } else {
      await axios.post('http://localhost:5000/products', form);
    }
    setForm({ name: '', price: '', feature: '' });
    loadProducts();
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({ name: item.name, price: item.price, feature: item.feature });
  };

  const handleDelete = async (id) => {
    await axios.delete('http://localhost:5000/products/' + id);
    loadProducts();
  };

  return (
    <Box sx={{ width: 400, mx: 'auto', mt: 4 }}>
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {editId ? 'Edit Product' : 'Add Product'}
        </Typography>

        <TextField fullWidth required name="name" label="Name" value={form.name} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth required name="price" label="Price" type="number" value={form.price} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth required name="feature" label="Feature" value={form.feature} onChange={handleChange} sx={{ mb: 2 }} />

        <Button fullWidth type="submit" variant="contained">
          {editId ? 'Update' : 'Add Product'}
        </Button>
      </Paper>

      <Typography variant="h6" sx={{ mb: 1 }}>
        Products ({products.length})
      </Typography>

      {products.map((item) => (
        <Card key={item._id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{item.name}</Typography>
            <Typography color="primary">Price: ₹{item.price}</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>{item.feature}</Typography>
            <Button size="small" variant="outlined" onClick={() => handleEdit(item)} sx={{ mr: 1 }}>
              Edit
            </Button>
            <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(item._id)}>
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default AdminPage;
