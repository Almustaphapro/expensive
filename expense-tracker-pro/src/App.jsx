import { useEffect, useMemo, useState } from "react";
import { Trash2, PlusCircle, Pencil } from "lucide-react";
import { motion } from "framer-motion";
import "./styles.css";

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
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
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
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
        amount: String(editingExpense.amount), // 🔥 FIX
      });
    }
  }, [editingExpense]);

  const submit = () => {
    if (!form.title || !form.amount || !form.date) return;
    onSave({ ...form, amount: Number(form.amount) });
    setForm({ title: "", amount: "", category: "Food", date: "" });
  };

  return (
    <div className="card">
      <div className="form-grid">
        <input value={form.title} placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input type="number" value={form.amount} placeholder="Amount" onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option>Food</option>
          <option>Transport</option>
          <option>Bills</option>
          <option>Shopping</option>
          <option>Others</option>
        </select>
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <button onClick={submit} className="primary">
          <PlusCircle size={16} /> {editingExpense ? "Update" : "Add"}
        </button>
      </div>
    </div>
  );
}

function FilterBar({ filter, setFilter, total }) {
  return (
    <div className="filter-bar">
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option>Food</option>
        <option>Transport</option>
        <option>Bills</option>
        <option>Shopping</option>
        <option>Others</option>
      </select>
      <strong>Total: ₦{total.toLocaleString()}</strong>
    </div>
  );
}

function ExpenseList({ expenses, onDelete, onEdit }) {
  if (expenses.length === 0) return <p className="empty">No expenses recorded</p>;

  return expenses.map((e) => (
    <motion.div key={e.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="expense-item">
      <div>
        <strong>{e.title}</strong>
        <div className="meta">{e.category} • {e.date}</div>
      </div>
      <div className="actions">
        <strong>₦{e.amount.toLocaleString()}</strong>
        <button onClick={() => onEdit(e)}><Pencil size={16} /></button>
        <button onClick={() => onDelete(e.id)}><Trash2 size={16} /></button>
      </div>
    </motion.div>
  ));
}
