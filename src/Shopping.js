import React, { useState } from 'react';

const Shopping = () => {
  const [count, setCount] = useState(false);

  function change() {
    setCount(!count);
  }

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="counter">
          <h1>{count ? "High quantity." : "low quantity."}</h1>
          <div className={count ? "box-white" : "box-dark"}>d</div>
          <button type="button" onClick={change} className="btn_counter">
            Dark/White
          </button>
          <br />
        </div>
      </form>
    </div>
  );
};

export default Shopping;

export function Profile() {
  const [open, setOpen] = useState(0);

  function toggle() {
    setOpen(open === 0 ? 1 : 0);
  }

  return (
    <div style={{ backgroundColor: open ? "black" : "white", height: "100vh" }}>
      <span onClick={toggle}>{open ? "$" : "#"}</span>
    </div>
  );
}