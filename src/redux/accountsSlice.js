import { createSlice } from "@reduxjs/toolkit";

const accountsSlice = createSlice({
  name: "accounts",
  initialState: {
    accounts: [
      { id: "acc_001", title: "Argent Bank Chèques (x3448)", amount: "$48,098.43", description: "Balance disponible" },
      { id: "acc_002", title: "Argent Bank Epargne (x6712)", amount: "$10,928.42", description: "Balance disponible" },
      { id: "acc_003", title: "Argent Bank Carte de Crédit(x8349)", amount: "$184.30", description: "Solde actuel" },
    ],
  },
  reducers: {},
});

export default accountsSlice.reducer;