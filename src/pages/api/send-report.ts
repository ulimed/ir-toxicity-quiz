import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json() as { name: string; email: string; pdfBase64: string };
    const { name, email, pdfBase64 } = body;

    // Get Resend API key from environment
    const resendApiKey = locals?.runtime?.env?.RESEND_API_KEY || import.meta.env.RESEND_API_KEY;
    
    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: 'Email service not configured' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const resend = new Resend(resendApiKey);

    // Convert base64 to buffer
    const pdfBuffer = Buffer.from(pdfBase64, 'base64');

    // Send email
    const { data, error } = await resend.emails.send({
      from: 'Toxicity Questionnaire <info@iriswellness.center>', // You'll need to configure your domain
      to: [email],
      subject: `Toxicity Questionnaire Results - ${name}`,
      html: `
        <h2>Toxicity Questionnaire Results</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p>Please find the complete questionnaire results attached as a PDF.</p>
        <br/>
        <p>This report was submitted via the Toxicity Questionnaire form.</p>
      `,
      attachments: [
        {
          filename: `Toxicity_Questionnaire_${name.replace(/\s+/g, '_')}.pdf`,
          content: pdfBuffer,
        },
      ],
    });

    if (error) {
      console.error('Resend error:', error);
      return new Response(JSON.stringify({ error: 'Failed to send email' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ success: true, messageId: data?.id }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    console.error('Error sending email:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};


