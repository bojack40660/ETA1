import { GlobalContext } from "../src/context/GlobalState";

import { useContext } from "react";

export const Balance = () => {
    const {transactions} = useContext(GlobalContext);

     const amounts = transactions.map(transaction => transaction.amount);

        const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);



    return(
        <>
        <h4> Your Balance  </h4>
        <h2 id='balance'>{total}</h2>

        </>

    )

}

//react dosent recognize the name of the file YET?