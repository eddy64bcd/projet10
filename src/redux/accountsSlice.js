import { createSlice } from "@reduxjs/toolkit";

const accountsSlice = createSlice({
  name: "accounts",
  initialState: {
    accounts: [
      { id: "acc_001", title: "Argent Bank Checking (x3448)", amount: "$48,098.43", description: "Available balance" },
      { id: "acc_002", title: "Argent Bank Savings (x6712)", amount: "$10,928.42", description: "Available balance" },
      { id: "acc_003", title: "Argent Bank Credit Card (x8349)", amount: "$184.30", description: "Current Balance" },
    ],
  },
  reducers: {},
});

export default accountsSlice.reducer;