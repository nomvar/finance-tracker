import { useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

import { deleteTransaction, clearAllTransactions } from '@/features/transactionSlice'; 

function Tab() {
    const transaction = useSelector((state) => state.transaction.items);
    const dispatch = useDispatch(); 

    const counts = useMemo(() => {
        return {
            all: transaction.length,
            sale: transaction.filter(t => t.operation === 'sale').length,
            buy: transaction.filter(t => t.operation === 'buy').length
        };
    }, [transaction]);

    const renderList = (type) => {
        const filtered = type === 'all'
            ? transaction
            : transaction.filter(t => t.operation === type);

        if (filtered.length === 0) {
            return <div className="text-center text-gray-400 mt-10">Тут пока пусто...</div>
        }

        return (
            <div className="flex flex-col gap-2 mt-4 w-100">
                <button
                    onClick={() => dispatch(clearAllTransactions())} 
                    className="w-full mt-5 py-2 text-sm text-red-500 hover:text-red-700 transition-colors flex items-center justify-center gap-2 border border-red-200 rounded-md hover:bg-red-50"
                >
                    <Trash2 size={16} />
                    Очистить всю историю
                </button>
                
                {filtered.map((item) => (
                    <div key={item.id} className="p-3 border rounded shadow-sm bg-white flex items-center justify-between">
                        <div className='flex items-center gap-4'>
                            <button
                                onClick={() => dispatch(deleteTransaction(item.id))} 
                                className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                            <div>
                                <div className="font-bold text-slate-800">{item.title} </div>
                                <div className={`text-xs ${item.operation === 'sale' ? 'text-green-600' : 'text-red-600'}`}>
                                    {item.operation === 'sale' ? 'Продажа' : 'Покупка'}
                                </div>
                            </div>
                        </div>
                        <div className="font-semibold text-slate-700">{item.price}$</div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <Tabs defaultValue='all' className="w-full">
            <TabsList className="flex w-full my-[40px]">
                <TabsTrigger value="all">Все ({counts.all})</TabsTrigger>
                <TabsTrigger value="sale">Продажа ({counts.sale})</TabsTrigger>
                <TabsTrigger value="buy">Покупка ({counts.buy})</TabsTrigger>
            </TabsList>

            <TabsContent value='all'>{renderList('all')}</TabsContent>
            <TabsContent value='sale'>{renderList('sale')}</TabsContent>
            <TabsContent value='buy'>{renderList('buy')}</TabsContent>
        </Tabs>
    );
}

export default Tab;