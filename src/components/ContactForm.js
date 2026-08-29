import React, { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSubmitted(false);
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section className="contact-section" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="section-kicker">Hablemos</p>
          <h2 id="contact-title">Comparte tu pregunta</h2>
          <p>Si tienes una sugerencia sobre el proyecto, puedes dejarla en este formulario de demostración.</p>
          <p className="contact-note">El formulario no envía correos todavía. Para conectarlo a un servicio real habría que añadir un backend o una plataforma de formularios.</p>
        </div>
        <form onSubmit={handleSubmit} className="contact-card">
          <div className="form-field">
            <label htmlFor="name">Nombre</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Tu nombre completo" autoComplete="name" required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Correo electrónico</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="tu.correo@ejemplo.com" autoComplete="email" required />
          </div>
          <div className="form-field">
            <label htmlFor="message">Mensaje</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="6" placeholder="Escribe tu mensaje aquí..." required />
          </div>
          <button type="submit" className="primary-action">Guardar mensaje de prueba</button>
          {submitted && <p className="success-message" role="status">Mensaje guardado como demostración. Gracias por escribir.</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;