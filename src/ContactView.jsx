import React from "react";
import { FaUserCircle } from "react-icons/fa";

function ContactView({ contact, onClose }) {
  if (!contact) return null;
  return (
    <div className="view-modal">
      <div className="view-content">
        <h3>Contact Details</h3>
        <div className="view-details">
          <div className="view-row">
            <FaUserCircle className="view-logo" />
            <span className="view-name">{contact.name}</span>
          </div>
          <div className="view-row">
            <strong>Email:</strong> <span>{contact.email}</span>
          </div>
          <div className="view-row">
            <strong>Phone Number:</strong> <span>{contact.mobile}</span>
          </div>
          <div className="view-row">
            <strong>Address:</strong> <span>{contact.address}</span>
          </div>
        </div>
        <button className="view-close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default ContactView;
