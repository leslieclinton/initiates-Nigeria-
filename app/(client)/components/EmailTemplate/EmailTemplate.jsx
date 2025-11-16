// components/EmailTemplate.jsx
export const EmailTemplate = ({ firstName, lastName, email, services, message }) => (
  <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: 1.5, color: '#333' }}>
    <h1>New Contact Form Submission</h1>
    <p><strong>Name:</strong> {firstName} {lastName}</p>
    <p><strong>Email:</strong> {email}</p>
    <p><strong>Service:</strong> {services}</p>
    <p><strong>Message:</strong></p>
    <p>{message}</p>
  </div>
);
