import React from "react";
import { FaPlus } from "react-icons/fa";

function Header({ onAdd }) {
  return (
    <div className="header">
      <h2>All Contacts</h2>
      <button className="add-btn" onClick={onAdd} title="Add Contact">
        <FaPlus />
      </button>
    </div>
  );
}

export default Header;
