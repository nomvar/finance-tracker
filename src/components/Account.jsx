import { TransactionContext } from "@/context/TransactionContext";
import { selectBalance } from "@/features/transactionSlice";
import { useContext } from "react";
import { useSelector } from "react-redux";

function Account() {
    const balance = useSelector(selectBalance)
    return (
        <div className="p-10 flex justify-center items-center gap-10  text-slate-800 mb-10">
            <h1 className="text-[36px] text-semibold">Мой счет: </h1>
            <div className="w-25 border border-slate-300  rounded-sm py-2">
                <span className="text-center">{balance}$</span>
            </div>
            
        </div>
    )
}

export default Account;