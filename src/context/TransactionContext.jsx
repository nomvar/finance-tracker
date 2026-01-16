import { createContext, useEffect, useMemo, useState } from "react";


export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const [transaction, setTransaction] = useState(() => {
        const savedData = localStorage.getItem("my_transactions");
        return savedData ? JSON.parse(savedData) : [];
    });

    useEffect(() => {
        localStorage.setItem("my_transactions", JSON.stringify(transaction));
    }, [transaction]);

    const balance = useMemo(() => {
        return transaction.reduce((acc, item) => {
            if (item.operation === "sale") {
                return acc + item.price;
            } else if (item.operation === "buy") {
                return acc - item.price;
            }
            return acc;
        }, 0);
    }, [transaction]);

    const income = useMemo(() => {
        return transaction
            .filter(item => item.operation === "sale")
            .reduce((acc, item) => acc + item.price, 0);
    }, [transaction]);


    const expense = useMemo(() => {
        return transaction
            .filter(item => item.operation === "buy")
            .reduce((acc, item) => acc + item.price, 0);
    }, [transaction]);

    const addTransaction = (newTransaction) => {

        const transactionWithId = {
            ...newTransaction,
            id: Date.now(),
        }

        setTransaction((prev) => [...prev, transactionWithId])
    }

    const deleteTransaction = (id) => {
        setTransaction((prev) => prev.filter(item => item.id !== id));
    };

    const clearAllTransactions = () => {

    const isConfirmed = window.confirm("Вы уверены, что хотите удалить все операции? Это действие нельзя отменить.");
    
    if (isConfirmed) {
        setTransaction([]);
    }
};

    return (
        <TransactionContext.Provider value={{ balance, transaction, addTransaction, income, expense, deleteTransaction, clearAllTransactions }}>
            {children}
        </TransactionContext.Provider>
    )
}
