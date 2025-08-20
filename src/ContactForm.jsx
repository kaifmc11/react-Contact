import React from "react";

function ContactForm({ formType, formData, handleFormChange, handleFormSubmit, handleFormReset, onCancel }) {
  return (
    <div className="form-modal">
      <form className="contact-form" onSubmit={handleFormSubmit}>
        <h3>{formType === "add" ? "Add Contact" : "Edit Contact"}</h3>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleFormChange}
          required
        />
        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleFormChange}
          required
        />
        <label>Phone Number:</label>
        <input
          type="text"
          name="mobile"
          placeholder="Enter your phone number"
          value={formData.mobile}
          onChange={handleFormChange}
          required
        />
        <label>Address:</label>
        <input
          type="text"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={handleFormChange}
        />
        <div className="form-actions">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleFormReset}>Reset</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
