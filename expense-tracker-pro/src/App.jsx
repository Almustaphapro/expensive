import React, { useEffect, useMemo, useState } from "react";
import { Trash2, PlusCircle, Pencil } from "lucide-react";
import { motion } from "framer-motion";
import "./styles.css";

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error loading expenses from localStorage:", error);
      return [];
    }
  });

  const [filter, setFilter] = useState("All");
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    } catch (error) {
      console.error("Error saving expenses to localStorage:", error);
    }
  }, [expenses]);

  const saveExpense = (expense) => {
    if (expense.id) {
      setExpenses(expenses.map((e) => (e.id === expense.id ? expense : e)));
    } else {
      setExpenses([{ ...expense, id: Date.now() }, ...expenses]);
    }
    setEditingExpense(null);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const filteredExpenses = useMemo(() => {
    if (filter === "All") return expenses;
    return expenses.filter((e) => e.category === filter);
  }, [expenses, filter]);

  const total = useMemo(() => {
    return filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);

  return (
    <div className="app">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Expense Tracker Pro
      </motion.h1>

      <ExpenseForm onSave={saveExpense} editingExpense={editingExpense} />

      <FilterBar filter={filter} setFilter={setFilter} total={total} />

      <ExpenseList
        expenses={filteredExpenses}
        onDelete={deleteExpense}
        onEdit={setEditingExpense}
      />
    </div>
  );
}

/* ================= COMPONENTS ================= */

function ExpenseForm({ onSave, editingExpense }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
  });

  useEffect(() => {
    if (editingExpense) {
      setForm({
        ...editingExpense,
        amount: String(editingExpense.amount),
        date: editingExpense.date || "",
      });
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!form.title.trim() || !form.amount || !form.date) {
      alert("Please fill in all required fields");
      return;
    }
    
    const amount = parseFloat(form.amount);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    
    onSave({ 
      ...form, 
      amount: amount,
      title: form.title.trim()
    });
    
    if (!editingExpense) {
      setForm({ 
        title: "", 
        amount: "", 
        category: "Food", 
        date: "" 
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="card">
      <div className="form-grid" onKeyPress={handleKeyPress}>
        <input 
          value={form.title} 
          placeholder="Title *" 
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input 
          type="number" 
          value={form.amount} 
          placeholder="Amount *" 
          min="0"
          step="0.01"
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
        <select 
          value={form.category} 
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Others">Others</option>
        </select>
        <input 
          type="date" 
          value={form.date} 
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <button onClick={handleSubmit} className="primary">
          <PlusCircle size={16} /> {editingExpense ? "Update Expense" : "Add Expense"}
        </button>
      </div>
    </div>
  );
}

function FilterBar({ filter, setFilter, total }) {
  return (
    <div className="filter-bar">
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Bills">Bills</option>
        <option value="Shopping">Shopping</option>
        <option value="Others">Others</option>
      </select>
      <div className="total-display">
        <strong>Total: ₦{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
      </div>
    </div>
  );
}

function ExpenseList({ expenses, onDelete, onEdit }) {
  if (expenses.length === 0) {
    return (
      <motion.p 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        className="empty"
      >
        No expenses recorded. Add your first expense above!
      </motion.p>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <motion.div 
          key={expense.id}
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="expense-item"
        >
          <div className="expense-info">
            <strong>{expense.title}</strong>
            <div className="meta">
              <span className="category">{expense.category}</span> • {expense.date}
            </div>
          </div>
          <div className="expense-actions">
            <strong className="amount">₦{expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
            <button 
              onClick={() => onEdit(expense)} 
              className="edit-btn"
              aria-label="Edit expense"
            >
              <Pencil size={16} />
            </button>
            <button 
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete "${expense.title}"?`)) {
                  onDelete(expense.id);
                }
              }} 
              className="delete-btn"
              aria-label="Delete expense"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}