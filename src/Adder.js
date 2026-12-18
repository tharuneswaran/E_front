import React, { useState } from "react";
import axios from "axios";
import { Box, Paper, Typography, TextField, Button } from "@mui/material";

function Adder() {
  const [formData, setFormData] = useState({
    id: "",
    catagorie: "",
    expenses: "",
    price: ""
  });

  const handle = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitData = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/add", formData);
      setFormData({ id: "", catagorie: "", expenses: "", price: "" });
    } catch (err) {
      alert("Backend server is not running on port 5000");
    }
  };


      return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
      <Paper elevation={3} sx={{ p: 2, width: 260 }}>
        <Typography variant="h6" gutterBottom align="center">
          Expense Tracker
        </Typography>

        <Box component="form" onSubmit={submitData} sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
          <TextField
            size="small"
            label="Expense ID"
            name="id"
            value={formData.id}
            onChange={handle}
            required
          />
          <TextField
            size="small"
            label="Expense Category"
            name="catagorie"
            value={formData.catagorie}
            onChange={handle}
            required
          />
          <TextField
            size="small"
            label="Product Expense"
            name="expenses"
            value={formData.expenses}
            onChange={handle}
            required
          />
          <TextField
            size="small"
            label="Expense Price"
            name="price"
            value={formData.price}
            onChange={handle}
            required
          />
          <Button type="submit" variant="contained" size="small">
            POST
          </Button>
          <Button type="submit" variant="contained" size="small">
            UPDATE
          </Button>
        </Box>
      </Paper>
    </Box>
  );
  
}

export default Adder;