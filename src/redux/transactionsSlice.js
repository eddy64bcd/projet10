import { createSlice } from "@reduxjs/toolkit";

const initialAccounts = {
  acc_001: {
    title: "Argent Bank (x3448)",
    amount: "$48,098.43",
    description: "Balance disponible",
    transactions: [
      { id: "txn_001", date: "27/02/20", description: "Boulangerie Golden Bakery", amount: "$8.00", balance: "$298.00", transactionType: "Electronique", category: "Alimentation", note: "Repas de midi" },
      { id: "txn_002", date: "27/02/20", description: "Boulangerie Golden Bakery", amount: "$8.00", balance: "$306.00", transactionType: "Electronique", category: "Alimentation", note: "" },
      { id: "txn_003", date: "27/02/20", description: "Boulangerie Golden Bakery", amount: "$8.00", balance: "$314.00", transactionType: "Electronique", category: "Alimentation", note: "lorem ipsum" },
      { id: "txn_004", date: "26/02/20", description: "Marché alimentaire", amount: "$52.30", balance: "$322.00", transactionType: "Electronique", category: "Alimentation", note: "" },
      { id: "txn_005", date: "25/02/20", description: "Netflix", amount: "$15.99", balance: "$374.30", transactionType: "Electronique", category: "Abonnements", note: "Mois de souscription" },
    ],
  },
  acc_002: {
    title: "Argent Bank Savings (x6712)",
    amount: "$10,928.42",
    description: "Balance disponible",
    transactions: [
      { id: "txn_006", date: "25/02/20", description: "virement depuis le compte chèques", amount: "$500.00", balance: "$10,928.42", transactionType: "Transfere", category: "Economie", note: "" },
    ],
  },
  acc_003: {
    title: "Argent Bank Credit Card (x8349)",
    amount: "$184.30",
    description: "Solde actuel",
    transactions: [
      { id: "txn_007", date: "27/02/20", description: "Amazon", amount: "$34.99", balance: "$184.30", transactionType: "Electronique", category: "Shopping", note: "" },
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