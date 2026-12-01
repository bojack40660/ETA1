import {useContext} from 'react';

import { GlobalContext } from "../src/context/GlobalState";

import { Transaction } from './Transaction';

export const TransactionList = ()=>{
    const {transactions} = useContext(GlobalContext);
        
    return(
        <>
        <h2>History</h2>
        <ul className="list">
            {transactions.map(transaction =>(<Transaction  key={transaction.id} transaction={transaction}/>  ))}

        </ul>
        </>

    )
}

///the creators dont want us to use IMPORT react from react!
