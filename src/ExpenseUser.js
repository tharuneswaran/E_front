import React, { useEffect, useState } from "react";
import axios from "axios";

function ExpenseUser() {
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/add").then((res) => {
      setList(res.data);
    });
  }, []);

  const deleteItem = (i) => {
    axios.delete("http://localhost:5000/add/" + i).then((res) => {
      setList(res.data);
    });
  };

  return (
    <div>
      <h1>Expense List</h1>
      {list.map((item, i) => (
        <div>
          <p>Expense ID:{item.id}</p>
          <p>Expense catagories:{item.catagorie}</p>
          <p>Expense :{item.expenses}</p>
          <p>Expense price:{item.price}</p>
          <button onClick={() => deleteItem(i)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseUser;