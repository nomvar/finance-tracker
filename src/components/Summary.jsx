import { TransactionContext } from "@/context/TransactionContext"
import { expense, income } from "@/features/transactionSlice"
import { useContext } from "react"
import { useSelector } from "react-redux"

function Summary() {
    const incomeValue = useSelector(income)
    const expenseValue = useSelector(expense)

    return (
        <div className="flex justify-center items-center gap-5 mt-15">
            <div className="flex gap-1 items-center">
                <p>Доход:</p>
                <span className="bg-green-300 text-white px-5 py-3 rounded-sm">{incomeValue}$</span>
            </div>
            <div className="flex gap-1 items-center">
                <p>Расход:</p>
                <span className="bg-red-300 text-white px-5 py-3 rounded-sm">{expenseValue}$</span>
            </div>
        </div>
    )
}

export default Summary