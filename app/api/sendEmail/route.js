import { EmailTemplate } from '../../(client)/components/EmailTemplate/EmailTemplate';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json(); // Parse incoming data
    const { firstName, lastName, email, message, services } = body;

    const { data, error } = await resend.emails.send({
      from: 'Initiates Group <mail@initiatesgroup.ng >', // Verified domain email
      to: ['info@initiatesgroup.com'], // Recipient
      subject: `New Contact Form Submission: From ${firstName} ${lastName}`, // Dynamic subject
      react: EmailTemplate({ firstName, lastName, email, services, message }), // React component
    });

    if (error) {
      console.error('Error sending email:', error);
      return new Response(JSON.stringify({ error }), { status: 500 });
    }

    return new Response(JSON.stringify(data), { status: 200 });
  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(JSON.stringify({ error: 'Failed to send email' }), { status: 500 });
  }
}
