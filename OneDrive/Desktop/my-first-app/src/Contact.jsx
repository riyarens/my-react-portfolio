import { useState } from 'react';

function Contact() {
  // 1. Create state for form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // 2. Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,     // Keep previous data
      [name]: value    // Update only the specific field changed
    }));
  };

  // 3. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page from refreshing
    alert(`Thank you, ${formData.name}! We received your message.`);
    // Here you would usually send data to a backend server
    console.log("Form Submitted:", formData); 
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h1>📬 Contact Us</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        {/* Name Input */}
        <label>Name:</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
          style={{ padding: '8px' }}
        />

        {/* Email Input */}
        <label>Email:</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
          style={{ padding: '8px' }}
        />

        {/* Message Input */}
        <label>Message:</label>
        <textarea 
          name="message" 
          value={formData.message} 
          onChange={handleChange} 
          rows="4"
          style={{ padding: '8px' }}
        ></textarea>

        <button type="submit" style={{ padding: '10px', marginTop: '10px', cursor: 'pointer' }}>
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;