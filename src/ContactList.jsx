import React from "react";
import { FaUserCircle, FaEye, FaTrash, FaEdit } from "react-icons/fa";

function ContactList({ contacts, onView, onEdit, onDelete }) {
  return (
    <div className="contacts-list">
      {contacts.length === 0 ? (
        <div className="no-contacts">No contacts found.</div>
      ) : (
        contacts.map((contact, idx) => (
          <div className="contact-card" key={contact.id}>
            <div className="contact-index">{idx + 1}</div>
            <FaUserCircle className="contact-logo" />
            <div className="contact-info">
              <div className="contact-name">{contact.name}</div>
              <div className="contact-mobile">{contact.mobile}</div>
            </div>
            <div className="contact-actions">
              <FaEye
                className="action-icon view"
                title="View"
                onClick={() => onView(contact)}
              />
              <FaEdit
                className="action-icon edit"
                title="Edit"
                onClick={() => onEdit(contact)}
              />
              <FaTrash
                className="action-icon delete"
                title="Delete"
                onClick={() => onDelete(contact.id)}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ContactList;
