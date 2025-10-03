import React, { useState } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import api from "../services/api";

const Insights = () => {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState("");

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const res = await api.get("/ai/insights"); // calls backend
      setInsights(res.data.insights);
    } catch (err) {
      console.error(err);
      setInsights("Failed to fetch insights");
    }
    setLoading(false);
  };

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6">💡 AI Insights</Typography>
        <Button variant="contained" onClick={fetchInsights} disabled={loading}>
          {loading ? "Thinking..." : "Get Insights"}
        </Button>
        {insights && (
          <Typography variant="body1" sx={{ mt: 2, whiteSpace: "pre-line" }}>
            {insights}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default Insights;
