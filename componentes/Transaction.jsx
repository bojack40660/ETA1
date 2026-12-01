import { GlobalContext } from "../src/context/GlobalState";

import { useContext } from "react";


export const Transaction = ({transaction})=>{
    const {deleteTransaction} = useContext(GlobalContext);
    const sign = transaction.amount < 0 ? '-' : '+';
    return(         //you gotta catch IT here in pharentesis.
        <li className={transaction.amount < 0 ? 'minus' : 'plus'}>
                {transaction.text}<span>{sign}${Math.abs(transaction.amount)}</span>
                    <button onClick={()=> deleteTransaction(transaction.id)} className="delete-btn">x</button>
                    </li>


    )



}











