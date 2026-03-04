'use client'
import { useState } from 'react'

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState([])
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState('expense')

  const addTransaction = () => {
    if (amount && description) {
      const newTransaction = {
        id: Date.now(),
        amount: parseFloat(amount),
        description,
        type,
        date: new Date().toLocaleDateString()
      }
      setTransactions([newTransaction, ...transactions])
      setAmount('')
      setDescription('')
    }
  }

  const totalIncome = transactions
  .filter(t => t.type === 'income')
  .reduce((sum, t) => sum + t.amount, 0)

const totalExpenses = transactions
  .filter(t => t.type === 'expense')
  .reduce((sum, t) => sum + t.amount, 0)

const totalLoanGiven = transactions
  .filter(t => t.type === 'loan-given')
  .reduce((sum, t) => sum + t.amount, 0)

const totalLoanReceived = transactions
  .filter(t => t.type === 'loan-received')
  .reduce((sum, t) => sum + t.amount, 0)

const balance = totalIncome - totalExpenses + totalLoanReceived - totalLoanGiven

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}> My Expense Tracker</h1>
      
      {/* Dashboard Cards */}
{/* Dashboard Cards */}
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
  <div style={{ padding: '20px', backgroundColor: '#e8f5e8', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
    <h3 style={{ margin: '0 0 10px 0', color: '#2d5a2d', fontSize: '14px' }}>Income</h3>
    <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2d5a2d', margin: 0 }}>?{totalIncome}</p>
  </div>
  
  <div style={{ padding: '20px', backgroundColor: '#ffe8e8', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
    <h3 style={{ margin: '0 0 10px 0', color: '#5a2d2d', fontSize: '14px' }}>Expenses</h3>
    <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#5a2d2d', margin: 0 }}>?{totalExpenses}</p>
  </div>
  
  <div style={{ padding: '20px', backgroundColor: '#fff4e6', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
    <h3 style={{ margin: '0 0 10px 0', color: '#8b4513', fontSize: '14px' }}>Loan Given</h3>
    <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b4513', margin: 0 }}>?{totalLoanGiven}</p>
  </div>
  
  <div style={{ padding: '20px', backgroundColor: '#f0f8ff', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
    <h3 style={{ margin: '0 0 10px 0', color: '#4169e1', fontSize: '14px' }}>Loan Received</h3>
    <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#4169e1', margin: 0 }}>?{totalLoanReceived}</p>
  </div>
  
  <div style={{ padding: '20px', backgroundColor: balance >= 0 ? '#e8f5ff' : '#fff0e8', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
    <h3 style={{ margin: '0 0 10px 0', color: balance >= 0 ? '#2d4a5a' : '#d2691e', fontSize: '14px' }}>Balance</h3>
    <p style={{ fontSize: '20px', fontWeight: 'bold', color: balance >= 0 ? '#2d4a5a' : '#d2691e', margin: 0 }}>?{balance}</p>
  </div>
</div>
      {/* Add Transaction Form */}
      <div style={{ backgroundColor: '#f8f9fa', padding: '25px', borderRadius: '10px', marginBottom: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0, color: '#333' }}>Add New Transaction</h3>
        <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', flexWrap: 'wrap' }}>
          <select 
            value={type} 
            onChange={(e) => setType(e.target.value)}
            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' }}
          >
<option value="expense">Expense</option>
<option value="income">Income</option>
<option value="loan-given">Loan Given</option>
<option value="loan-received">Loan Received</option>            

          </select>
          
          <input 
            type="number" 
            placeholder="Amount (?)" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd', flex: '1', minWidth: '150px', fontSize: '14px' }}
          />
          
          <input 
            type="text" 
            placeholder="Description (e.g., Groceries, Salary)" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd', flex: '2', minWidth: '200px', fontSize: '14px' }}
          />
          
          <button 
            onClick={addTransaction}
            style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            Add
          </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ margin: 0, padding: '20px 20px 10px 20px', color: '#333' }}>Recent Transactions</h3>
        
        {transactions.length === 0 ? (
          <p style={{ padding: '20px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
            No transactions yet. Add your first transaction above! ??
          </p>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {transactions.map((transaction) => (
              <div 
                key={transaction.id}
                style={{ 
                  padding: '15px 20px', 
                  borderBottom: '1px solid #eee',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
{transaction.type === 'income' ? '[INCOME]' : 
 transaction.type === 'expense' ? '[EXPENSE]' : 
 transaction.type === 'loan-given' ? '[LOAN GIVEN]' : '[LOAN RECEIVED]'} {transaction.description}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>{transaction.date}</div>
                </div>
                <div 
                  style={{ 
                    fontWeight: 'bold', 
                    fontSize: '16px',
                    color: transaction.type === 'income' ? '#28a745' : '#dc3545'
                  }}
                >
                  {transaction.type === 'income' ? '+' : '-'}?{transaction.amount}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}