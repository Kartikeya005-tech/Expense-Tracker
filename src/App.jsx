import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { PlusCircle, Trash2, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

function App() {
  // State for our transactions, loading from local storage if available
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expense-tracker-data');
    return saved ? JSON.parse(saved) : [];
  });

  // State for our input form
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  // Save to local storage whenever transactions change
  useEffect(() => {
    localStorage.setItem('expense-tracker-data', JSON.stringify(transactions));
  }, [transactions]);

  // Calculate totals
  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

  // Add new transaction
  const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      id: uuidv4(),
      text,
      amount: +amount // convert string to number
    };

    setTransactions([newTransaction, ...transactions]);
    setText('');
    setAmount('');
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 font-sans text-gray-800">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden md:max-w-2xl">
        <div className="md:flex md:flex-col p-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Expense Tracker</h1>
            <p className="text-gray-500 mt-2">Manage your budget effortlessly</p>
          </div>

          {/* Balance Card */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-md mb-8">
            <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Your Balance</p>
            <h2 className="text-4xl font-bold mt-1 flex items-center">
              <DollarSign size={32} className="mr-1" />{total}
            </h2>
            
            <div className="flex justify-between mt-6 pt-4 border-t border-white/20">
              <div className="flex items-center">
                <div className="bg-white/20 p-2 rounded-full mr-3">
                  <TrendingUp size={20} className="text-green-300" />
                </div>
                <div>
                  <p className="text-xs opacity-80 uppercase">Income</p>
                  <p className="text-lg font-semibold">${income}</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-white/20 p-2 rounded-full mr-3">
                  <TrendingDown size={20} className="text-red-300" />
                </div>
                <div>
                  <p className="text-xs opacity-80 uppercase">Expense</p>
                  <p className="text-lg font-semibold">${expense}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Add Transaction Form */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold border-b pb-2 mb-4">Add New Transaction</h3>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input 
                  type="text" 
                  value={text} 
                  onChange={(e) => setText(e.target.value)} 
                  placeholder="e.g. Salary, Groceries..." 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount <span className="text-xs text-gray-500 font-normal">(negative - expense, positive + income)</span>
                </label>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                  placeholder="-50 or 1000" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                />
              </div>
              <button 
                type="submit" 
                className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                <PlusCircle size={18} className="mr-2" /> Add Transaction
              </button>
            </form>
          </div>

          {/* Transaction History */}
          <div>
            <h3 className="text-lg font-semibold border-b pb-2 mb-4">History</h3>
            {transactions.length === 0 ? (
              <p className="text-gray-500 text-center py-4 italic">No transactions yet.</p>
            ) : (
              <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {transactions.map(transaction => {
                  const isExpense = transaction.amount < 0;
                  return (
                    <li 
                      key={transaction.id} 
                      className={`flex justify-between items-center bg-gray-50 p-3 rounded-md border-r-4 shadow-sm group ${isExpense ? 'border-red-500' : 'border-green-500'}`}
                    >
                      <span className="font-medium">{transaction.text}</span>
                      <div className="flex items-center">
                        <span className={`font-bold mr-4 ${isExpense ? 'text-red-600' : 'text-green-600'}`}>
                          {isExpense ? '-' : '+'}${Math.abs(transaction.amount)}
                        </span>
                        <button 
                          onClick={() => deleteTransaction(transaction.id)}
                          className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;