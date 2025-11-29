const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Set up Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  secure: true,
  port: 465,
  auth: {
    user: 'toubkalhikes@gmail.com', // Replace with your email
    pass: 'urjx leqj bzdl ofsm', // Replace with your app password (preferably using environment variables)
  },
});

// Endpoint to send email
app.post('/send-email', (req, res) => {
  const { fullName, email, phone, travelDate, people, groupNumber, enquiry } = req.body;

  // Email to the company
  const companyEmailTemplate = `
    <div style="font-family: 'Poppins', sans-serif; color: #333;">
      <img src="cid:logo" alt="Toubkalhikes Logo" style="width: 300px; margin-bottom: 20px;" />
      <h1 style="color: #1B1430; font-size: 24px;">New Tour Enquiry</h1>
      <p style="font-size: 16px; color: #555;">You have received a new tour inquiry from <strong>${fullName}</strong> (${email}).</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 15px;">
        <tr style="background-color: #f4f4f4; text-align: left;">
          <th style="padding: 8px; border: 1px solid #ddd;">Detail</th>
          <th style="padding: 8px; border: 1px solid #ddd;">Information</th>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Phone Number</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${phone}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Travel Date</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${travelDate}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Number of People</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${people}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Group Number</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${groupNumber || 'N/A'}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Enquiry</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${enquiry}</td>
        </tr>
      </table>
      
      <p style="font-size: 14px; color: #777; margin-top: 20px;">Best Regards,<br> Toubkalhikes Team</p>
    </div>
  `;

  // Email to the customer
  const customerEmailTemplate = `
    <div style="font-family: 'Poppins', sans-serif; color: #333; padding: 20px;">
      <img src="cid:logo" alt="Toubkalhikes Logo" style="width: 300px; margin-bottom: 20px;" />
      <h1 style="color: #1B1430; font-size: 24px;">Thank You for Your Enquiry</h1>
      <p style="font-size: 16px; color: #555;">Dear <strong>${fullName}</strong>,</p>
      <p style="font-size: 14px; color: #555;">Thank you for reaching out to us! Here is a summary of your inquiry:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 15px;">
        <tr style="background-color: #f4f4f4; text-align: left;">
          <th style="padding: 8px; border: 1px solid #ddd;">Detail</th>
          <th style="padding: 8px; border: 1px solid #ddd;">Information</th>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Phone Number</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${phone}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Travel Date</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${travelDate}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Number of People</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${people}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Group Number</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${groupNumber || 'N/A'}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">Enquiry</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${enquiry}</td>
        </tr>
      </table>
      
      <p style="font-size: 14px; color: #777; margin-top: 20px;">Best Regards,<br> Toubkalhikes Team</p>
    </div>
  `;

  // Common attachment with the logo image
  const logoAttachment = {
    filename: 'Logo.png',
    path: path.join(__dirname, 'public', 'Logo.png'), // Make sure the path is correct
    cid: 'logo' // Same as the cid in the img src above
  };

  // Send email to the company
  const mailOptionsCompany = {
    from: 'toubkalhikes@gmail.com',
    to: 'toubkalhikes@gmail.com',
    subject: `New Tour Enquiry from ${fullName}`,
    html: companyEmailTemplate,
    attachments: [logoAttachment]
  };

  // Send email to the customer
  const mailOptionsCustomer = {
    from: 'toubkalhikes@gmail.com',
    to: email,
    subject: 'We Have Received Your Enquiry',
    html: customerEmailTemplate,
    attachments: [logoAttachment]
  };

  // Send both emails
  transporter.sendMail(mailOptionsCompany, (error, info) => {
    if (error) {
      console.error('Error sending email to company:', error);
      return res.status(500).send('Error sending email to company: ' + error.message);
    }

    transporter.sendMail(mailOptionsCustomer, (error, info) => {
      if (error) {
        console.error('Error sending email to customer:', error);
        return res.status(500).send('Error sending email to customer: ' + error.message);
      }
      res.status(200).send('Emails sent successfully: ' + info.response);
    });
  });
});
// Endpoint for Contact Us
app.post('/contact-us', (req, res) => {
  const { fullName, email, subject, message } = req.body;

  // Email to the company
  const companyEmailTemplate = `
    <div style="font-family: 'Poppins', sans-serif; color: #333;">
      <img src="cid:logo" alt="Toubkalhikes Logo" style="width: 300px; margin-bottom: 20px;" />
      <h1 style="color: #1B1430; font-size: 24px;">New Contact Us Submission</h1>
      <p style="font-size: 16px; color: #555;">You have received a new message from <strong>${fullName}</strong> (${email}).</p>
      <p style="font-size: 14px; color: #555;">Subject: ${subject}</p>
      <p style="font-size: 14px; color: #555;">Message: ${message}</p>
      <p style="font-size: 14px; color: #777; margin-top: 20px;">Best Regards,<br> Toubkalhikes Team</p>
    </div>
  `;

  // Email to the customer
  const customerEmailTemplate = `
    <div style="font-family: 'Poppins', sans-serif; color: #333; padding: 20px;">
      <img src="cid:logo" alt="Toubkalhikes Logo" style="width: 300px; margin-bottom: 20px;" />
      <h1 style="color: #1B1430; font-size: 24px;">Thank You for Contacting Us</h1>
      <p style="font-size: 16px; color: #555;">Dear <strong>${fullName}</strong>,</p>
      <p style="font-size: 14px; color: #555;">Thank you for reaching out to us! We have received your message and will get back to you shortly.</p>
      <p style="font-size: 14px; color: #777; margin-top: 20px;">Best Regards,<br> Toubkalhikes Team</p>
    </div>
  `;

  // Common attachment with the logo image
  const logoAttachment = {
    filename: 'Logo.png',
    path: path.join(__dirname, 'public', 'Logo.png'), // Make sure the path is correct
    cid: 'logo' // Same as the cid in the img src above
  };

  // Send email to the company
  const mailOptionsCompany = {
    from: 'toubkalhikes@gmail.com',
    to: 'toubkalhikes@gmail.com',
    subject: `New Contact Us Message from ${fullName}`,
    html: companyEmailTemplate,
    attachments: [logoAttachment]
  };

  // Send email to the customer
  const mailOptionsCustomer = {
    from: 'toubkalhikes@gmail.com',
    to: email,
    subject: 'We Have Received Your Message',
    html: customerEmailTemplate,
    attachments: [logoAttachment]
  };

  // Send both emails
  transporter.sendMail(mailOptionsCompany, (error, info) => {
    if (error) {
      console.error('Error sending email to company:', error);
      return res.status(500).send('Error sending email to company: ' + error.message);
    }

    transporter.sendMail(mailOptionsCustomer, (error, info) => {
      if (error) {
        console.error('Error sending email to customer:', error);
        return res.status(500).send('Error sending email to customer: ' + error.message);
      }
      res.status(200).send('Emails sent successfully: ' + info.response);
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});