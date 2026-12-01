import { useState } from 'react'

import { Header  } from '../componentes/header';
import { Balance } from '../componentes/Balance';
import { IncomeExpenses } from '../componentes/IncomeExpenses';
import { TransactionList } from '../componentes/TransactionList';
import { AddTransaction } from '../componentes/AddTransaction';
import { GlobalProvider } from './context/GlobalState';
import './App.css'

function App() {

  return (
    <GlobalProvider>
      <Header />
      <div className='container'>
      <Balance />
      <IncomeExpenses />
      <TransactionList />
      <AddTransaction />
      </div>

    </GlobalProvider>
      
  
  )
}

export default App
