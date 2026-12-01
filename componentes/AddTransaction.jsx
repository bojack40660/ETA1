import { useState, useContext } from "react"

import { GlobalContext } from "../src/context/GlobalState";

export const AddTransaction = ()=>{
    const [text, setText] = useState('');
    ///here we can get an error with "text"
    const [Amount, setAmount] = useState(0);
    const {addTransaction} = useContext(GlobalContext);

    const onSubmit = e => {
  e.preventDefault();

  const newTransaction = {
    id: Math.floor(Math.random() * 100000000),
    text,
    amount: +Amount // convert to number
  };

  addTransaction(newTransaction);
  setText('');
  setAmount(0);
}
    return (
        <>
            <h3>Add new transaction</h3>
      <form onSubmit={onSubmit}> 
        <div className="form-control">
          <label htmlFor="text">Text</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." />
        </div>
        <div className="form-control">
          <label htmlFor="name"
            >Amount<br/>
            (negative - expense, positive - income)</label>
          <input type="number" value={Amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter Price..." />
        </div>
        <button className="btn">Add transaction</button>
      </form>
    



        </>
    )



}






