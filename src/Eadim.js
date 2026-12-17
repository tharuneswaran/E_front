import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import macbookImg from './Asset/macbook.jpg';

function Eadmin() {
  const [products, setProducts] = useState([
    {
      name: 'MacBook',
      price: '119900',
      rating: 4.5,
      feature: 'M3 Chip, 16GB RAM, 512GB SSD',
      image: macbookImg,
    },
  ]);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState(4);
  const [feature, setFeature] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setProducts([
      ...products,
      { name, price, rating, feature, image: macbookImg },
    ]);
    setName('');
    setPrice('');
    setRating(4);
    setFeature('');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 3,
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: 4,
          width: '80%',
          maxWidth: 420,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
        }}
      >
        <h2 style={{ margin: 0, textAlign: 'center' }}>
          Product Page
        </h2>

        <TextField
          required
          id="product-name"
          label="Product Name"
          variant="filled"
          
          
        />

        <TextField
          required
          id="price"
          label="Price"
          type="number"
          variant="filled"
          
          
        />

        <Box>
          <Typography variant="body2">Rating</Typography>
          <Rating
            value={rating}
            precision={0.5}
            onChange={(e, newValue) => setRating(newValue || 0)}
          />
        </Box>

        <TextField
          required
          id="feature"
          label="Feature"
          variant="filled"
          fullWidth
          value={feature}
          onChange={(e) => setFeature(e.target.value)}
        />

        <Button type="submit" variant="contained" size="large">
          Add Product
        </Button>
      </Paper>

      <Box sx={{ width: '80%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <h3 style={{ margin: 0, textAlign: 'center' }}>
          Dashboard ({products.length})
        </h3>

        {products.map((item, index) => (
          <Card key={index} elevation={3}>
            <CardMedia
              component="img"
              height="200"
              image={item.image}
              alt={item.name}
            />
            <CardContent>
              <Typography variant="h6">{item.name}</Typography>
              <Typography color="primary">Price: ₹{item.price}</Typography>
              <Rating value={item.rating} precision={0.5} readOnly />
              <Typography variant="body2">Feature: {item.feature}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default Eadmin;
