import { createSlice } from '@reduxjs/toolkit';

const transactionSlice = createSlice({
    name: 'transaction',
    initialState: {
        items: []
    },
    reducers: {
        addTransaction: (state, action) => {
            state.items.push({
                id: Date.now(),
                ...action.payload
            });
        },
        
        deleteTransaction: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        clearAllTransactions: (state) => {
            state.items = [];
        }
    }
});




export const { addTransaction, deleteTransaction, clearAllTransactions } = transactionSlice.actions;

export const selectBalance = (state) => {
    return state.transaction.items.reduce((acc, item) => {
        if (item.operation === 'sale') {
            return acc + Number(item.price);
        } else if (item.operation === 'buy') {
            return acc - Number(item.price);
        }
        return acc;
    }, 0);
};

export const income = (state) => {
    return state.transaction.items
        .filter(i => i.operation === 'sale')
        .reduce((acc, i) => {
            return acc += i.price
        }, 0)
}

export const expense = (state) => {
    return state.transaction.items
        .filter(i => i.operation === 'buy')
        .reduce((acc, i) => {
            return acc += i.price
        }, 0)
}

export default transactionSlice.reducer;