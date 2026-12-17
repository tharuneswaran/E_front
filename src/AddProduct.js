
import React, { useState } from 'react';
import axios from 'axios';
import { Paper, TextField, Button } from '@mui/material';

function AddProduct() {
  const [form, setForm] = useState({ name: '', price: '', feature: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/products', form);
    console.log(res.data);
    setForm({ name: '', price: '', feature: '' });
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{ width: 350, mx: 'auto', mt: 6, p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      <h2 style={{ margin: 0, textAlign: 'center' }}>Add Product</h2>
      <TextField required name="name" label="Product Name"  onChange={handleChange} />
      <TextField required name="price" label="Price" type="number"  onChange={handleChange} />
      <TextField required name="feature" label="Feature"  onChange={handleChange} />
      <Button type="submit" variant="contained">Add Product</Button>
    </Paper>
  );
}

export default AddProduct;