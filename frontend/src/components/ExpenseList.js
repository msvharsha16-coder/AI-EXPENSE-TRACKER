import React from "react";
import { Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const ExpenseList = ({ expenses }) => (
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>Title</TableCell>
        <TableCell>Amount</TableCell>
        <TableCell>Category</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {expenses.map((exp) => (
        <TableRow key={exp.id}>
          <TableCell>{exp.title}</TableCell>
          <TableCell>{exp.amount}</TableCell>
          <TableCell>{exp.category}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export default ExpenseList;
