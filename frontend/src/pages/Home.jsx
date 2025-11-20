import { useState } from 'react';

const Home = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    startDate: '',
    endDate: '',
  });

  // Format Currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Filter handler
  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({ type: '', startDate: '', endDate: '' });
  };

  // Add Transaction
  const handleAddTransaction = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newTransaction = {
      _id: Date.now(),
      type: formData.get('type'),
      amount: parseFloat(formData.get('amount')),
      category: formData.get('category'),
      description: formData.get('description'),
      date: formData.get('date') || new Date().toISOString().split('T')[0]
    };

    setTransactions([newTransaction, ...transactions]);

    // Update Summary
    if (newTransaction.type === "income") {
      setSummary(prev => ({
        ...prev,
        income: prev.income + newTransaction.amount,
        balance: prev.balance + newTransaction.amount
      }));
    } else {
      setSummary(prev => ({
        ...prev,
        expense: prev.expense + newTransaction.amount,
        balance: prev.balance - newTransaction.amount
      }));
    }

    e.target.reset();
    setShowForm(false);
    alert("Transaction added successfully!");
  };

  // Edit Transaction
  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  // Update Transaction
  const handleUpdateTransaction = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const updated = {
      ...editingTransaction,
      type: formData.get('type'),
      amount: parseFloat(formData.get('amount')),
      category: formData.get('category'),
      description: formData.get('description'),
      date: formData.get('date'),
    };

    // Summary adjust old value remove karke new value add karna
    if (editingTransaction.type === "income") {
      setSummary(prev => ({
        ...prev,
        income: prev.income - editingTransaction.amount,
        balance: prev.balance - editingTransaction.amount
      }));
    } else {
      setSummary(prev => ({
        ...prev,
        expense: prev.expense - editingTransaction.amount,
        balance: prev.balance + editingTransaction.amount
      }));
    }

    if (updated.type === "income") {
      setSummary(prev => ({
        ...prev,
        income: prev.income + updated.amount,
        balance: prev.balance + updated.amount
      }));
    } else {
      setSummary(prev => ({
        ...prev,
        expense: prev.expense + updated.amount,
        balance: prev.balance - updated.amount
      }));
    }

    setTransactions((prev) =>
      prev.map((t) => (t._id === editingTransaction._id ? updated : t))
    );

    setEditingTransaction(null);
    setShowForm(false);
    alert("Transaction updated successfully!");
  };

  // Delete Transaction
  const handleDelete = (id) => {
    const t = transactions.find(x => x._id === id);

    if (t.type === "income") {
      setSummary(prev => ({
        ...prev,
        income: prev.income - t.amount,
        balance: prev.balance - t.amount
      }));
    } else {
      setSummary(prev => ({
        ...prev,
        expense: prev.expense - t.amount,
        balance: prev.balance + t.amount
      }));
    }

    setTransactions(transactions.filter(t => t._id !== id));
    alert("Transaction deleted successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Track your income and expenses</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white">
            <p className="text-sm">Total Income</p>
            <p className="text-3xl font-bold">{formatCurrency(summary.income)}</p>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
            <p className="text-sm">Total Expense</p>
            <p className="text-3xl font-bold">{formatCurrency(summary.expense)}</p>
          </div>

          <div className={`rounded-2xl shadow-lg p-6 text-white ${
            summary.balance >= 0
              ? "bg-blue-600"
              : "bg-orange-600"
          }`}>
            <p className="text-sm">Balance</p>
            <p className="text-3xl font-bold">{formatCurrency(summary.balance)}</p>
          </div>

        </div>

        {/* Transactions Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>

            <button
              onClick={() => {
                setShowForm(true);
                setEditingTransaction(null);
              }}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl"
            >
              + Add Transaction
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="p-6 bg-gray-50 border-b">
              <form onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <div>
                    <label className="text-sm">Type</label>
                    <select
                      name="type"
                      defaultValue={editingTransaction?.type || "income"}
                      className="w-full border px-3 py-2 rounded-lg"
                    >
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm">Amount</label>
                    <input
                      name="amount"
                      type="number"
                      defaultValue={editingTransaction?.amount || ""}
                      className="w-full border px-3 py-2 rounded-lg"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm">Category</label>
                    <input
                      name="category"
                      type="text"
                      defaultValue={editingTransaction?.category || ""}
                      className="w-full border px-3 py-2 rounded-lg"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm">Date</label>
                    <input
                      name="date"
                      type="date"
                      defaultValue={editingTransaction?.date || new Date().toISOString().split("T")[0]}
                      className="w-full border px-3 py-2 rounded-lg"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-sm">Description</label>
                    <textarea
                      name="description"
                      defaultValue={editingTransaction?.description || ""}
                      className="w-full border px-3 py-2 rounded-lg"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingTransaction(null);
                    }}
                    className="px-5 py-2 bg-gray-200 rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 text-white rounded-xl"
                  >
                    {editingTransaction ? "Update" : "Save"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* List */}
          <div className="divide-y">
            {transactions.map((t) => (
              <div key={t._id} className="p-6 flex justify-between">

                <div>
                  <p className="font-semibold">{t.category}</p>
                  <p className="text-sm">{t.description}</p>
                  <p className="text-xs text-gray-500">{t.date}</p>
                </div>

                <div className="text-right">
                  <p
                    className={`text-xl font-bold ${
                      t.type === "income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </p>

                  <div className="flex justify-end gap-3 text-sm mt-2">
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(t._id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
