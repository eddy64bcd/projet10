import { createSlice } from "@reduxjs/toolkit";

const initialAccounts = {
  acc_001: {
    title: "Argent Bank Checking (x3448)",
    amount: "$48,098.43",
    description: "Available balance",
    transactions: [
      { id: "txn_001", date: "27/02/20", description: "Golden Sun Bakery", amount: "$8.00", balance: "$298.00", transactionType: "Electronic", category: "Food", note: "Breakfast meeting" },
      { id: "txn_002", date: "27/02/20", description: "Golden Sun Bakery", amount: "$8.00", balance: "$306.00", transactionType: "Electronic", category: "Food", note: "" },
      { id: "txn_003", date: "27/02/20", description: "Golden Sun Bakery", amount: "$8.00", balance: "$314.00", transactionType: "Electronic", category: "Food", note: "lorem ipsum" },
      { id: "txn_004", date: "26/02/20", description: "Whole Foods Market", amount: "$52.30", balance: "$322.00", transactionType: "Electronic", category: "Food", note: "" },
      { id: "txn_005", date: "25/02/20", description: "Netflix", amount: "$15.99", balance: "$374.30", transactionType: "Electronic", category: "Entertainment", note: "Monthly subscription" },
    ],
  },
  acc_002: {
    title: "Argent Bank Savings (x6712)",
    amount: "$10,928.42",
    description: "Available balance",
    transactions: [
      { id: "txn_006", date: "25/02/20", description: "Transfer from Checking", amount: "$500.00", balance: "$10,928.42", transactionType: "Transfer", category: "Savings", note: "" },
    ],
  },
  acc_003: {
    title: "Argent Bank Credit Card (x8349)",
    amount: "$184.30",
    description: "Current Balance",
    transactions: [
      { id: "txn_007", date: "27/02/20", description: "Amazon", amount: "$34.99", balance: "$184.30", transactionType: "Electronic", category: "Shopping", note: "" },
    ],
  },
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState: {
    accounts: initialAccounts,
  },
  reducers: {
    updateCategory: (state, action) => {
      const { accountId, id, category } = action.payload;
      const transaction = state.accounts[accountId]?.transactions.find((t) => t.id === id);
      if (transaction) {
        transaction.category = category;
      }
    },
    updateNote: (state, action) => {
      const { accountId, id, note } = action.payload;
      const transaction = state.accounts[accountId]?.transactions.find((t) => t.id === id);
      if (transaction) {
        transaction.note = note;
      }
    },
  },
});

export const { updateCategory, updateNote } = transactionsSlice.actions;
export default transactionsSlice.reducer;