import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import api from "../services/api";

const ExpenseForm = ({ onAdd }) => {
  const [form, setForm] = useState({ title: "", amount: "", category: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/expenses", form);
    onAdd(res.data);
    setForm({ title: "", amount: "", category: "" });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <TextField
        name="title"
        label="Title"
        value={form.title}
        onChange={handleChange}
        sx={{ mr: 2 }}
      />
      <TextField
        name="amount"
        label="Amount"
        type="number"
        value={form.amount}
        onChange={handleChange}
        sx={{ mr: 2 }}
      />
      <TextField
        name="category"
        label="Category"
        value={form.category}
        onChange={handleChange}
        sx={{ mr: 2 }}
      />
      <Button type="submit" variant="contained">
        Add
      </Button>
    </Box>
  );
};

export default ExpenseForm;
