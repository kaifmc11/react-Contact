import React, { useState } from "react";
import Header from "./Header";
import SearchBar from "./SearchBar";
import ContactList from "./ContactList";
import ContactForm from "./ContactForm";
import ContactView from "./ContactView";
import "./ContactManager.css";

const initialContacts = [
  {
    id: 1,
    name: "Aaron",
    mobile: "5785664545",
    email: "aaron@gmail.com",
    address: "123 Main St"
  },
  {
    id: 2,
    name: "Buincy Hanson",
    mobile: "5785664545",
    email: "hanson@gmail.com",
    address: "456 Elm St"
  }
];

function ContactManager() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState("add");
  const [selectedContact, setSelectedContact] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: ""
  });
  const [showView, setShowView] = useState(false);

  const filteredContacts = contacts.filter(
    c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.mobile.includes(search)
  );

  const handleAddClick = () => {
    setFormType("add");
    setFormData({ name: "", email: "", mobile: "", address: "" });
    setShowForm(true);
    setShowView(false);
  };

  const handleEditClick = contact => {
    setFormType("edit");
    setFormData({
      name: contact.name,
      email: contact.email,
      mobile: contact.mobile,
      address: contact.address || ""
    });
    setSelectedContact(contact);
    setShowForm(true);
    setShowView(false);
  };

  const handleViewClick = contact => {
    setSelectedContact(contact);
    setShowView(true);
    setShowForm(false);
  };

  const handleDeleteClick = id => {
    setContacts(contacts.filter(c => c.id !== id));
    setShowView(false);
  };

  const handleFormChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = e => {
    e.preventDefault();
    if (formType === "add") {
      const newContact = {
        id: contacts.length ? Math.max(...contacts.map(c => c.id)) + 1 : 1,
        ...formData
      };
      setContacts([...contacts, newContact]);
    } else if (formType === "edit" && selectedContact) {
      setContacts(
        contacts.map(c =>
          c.id === selectedContact.id ? { ...selectedContact, ...formData } : c
        )
      );
    }
    setShowForm(false);
    setSelectedContact(null);
    setFormData({ name: "", email: "", mobile: "", address: "" });
  };

  const handleFormReset = () => {
    setFormData({ name: "", email: "", mobile: "", address: "" });
  };

  return (
    <div className="contact-manager-container">
      <Header onAdd={handleAddClick} />
      <SearchBar search={search} setSearch={setSearch} />
      <ContactList
        contacts={filteredContacts}
        onView={handleViewClick}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />
      {showForm && (
        <ContactForm
          formType={formType}
          formData={formData}
          handleFormChange={handleFormChange}
          handleFormSubmit={handleFormSubmit}
          handleFormReset={handleFormReset}
          onCancel={() => setShowForm(false)}
        />
      )}
      {showView && selectedContact && (
        <ContactView contact={selectedContact} onClose={() => setShowView(false)} />
      )}
    </div>
  );
}

export default ContactManager;
