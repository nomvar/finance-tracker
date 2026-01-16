import './App.css'
import Form from './components/Form'
import Account from './components/Account'
import Tab from './components/Tab'
import { TransactionProvider } from './context/TransactionContext'
import Summary from './components/Summary'

function App() {

    return (
        <TransactionProvider>
            <div className='layout'>
                <aside className="sidebar">
                    <Account />
                    <Form />
                    <Summary />
                </aside>

                <main className="main flex w-full max-w-sm flex-col gap-6">
                    <Tab />
                </main>

            </div>
        </TransactionProvider>

    )

}

export default App
