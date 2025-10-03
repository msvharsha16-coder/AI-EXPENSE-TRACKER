import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";
import Insights from "../components/Insights";
import api from "../services/api";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    api.get("/expenses").then((res) => setExpenses(res.data));
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <ExpenseForm onAdd={(exp) => setExpenses([...expenses, exp])} />
      <ExpenseList expenses={expenses} />
      <ExpenseChart expenses={expenses} />
      <Insights />
    </Container>
  );
};

export default Dashboard;
