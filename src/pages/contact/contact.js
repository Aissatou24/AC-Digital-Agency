import { useState } from "react";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cher(e) ${formData.nom}, nous avons bien reçu votre message. Nos équipes vous contacteront dans les plus brefs délais.`);
    
    setFormData({
      nom: "",
      email: "",
      sujet: "",
      message: ""
    });
  };

  return (
    <div className="contact">
      <h1>Contactez-nous</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="text" name="sujet" placeholder="Sujet" value={formData.sujet} onChange={handleChange} required />
        <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} required />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default Contact;