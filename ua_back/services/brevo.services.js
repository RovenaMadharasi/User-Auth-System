
const sendBrevoEmail = async ({ to, subject, htmlContent }) => {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'Content-Type': 'application/json',
      'accept': 'application/json'
    },
    body: JSON.stringify({
      sender: {
        name: process.env.EMAIL_FROM_NAME,
        email: process.env.EMAIL_FROM
      },
      to: [{ email: to }],
      subject,
      htmlContent
    })
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Brevo email failed: ${error}`)
  }

  return response.json()
}

export const sendWelcomeMail = async (email, name) => {
  return sendBrevoEmail({
    to: email,
    subject: 'Welcome to AuthApp',
    htmlContent: `
      <h2>Welcome ${name}!</h2>
      <p>Your account has been successfully created.</p>
      <p>Thank you for joining AuthApp.</p>
    `
  })
}

export const sendPasswordResetMail = async (email, name, resetLink) => {
  return sendBrevoEmail({
    to: email,
    subject: 'Password Reset Request',
    htmlContent: `
      <h2>Hello ${name},</h2>
      <p>You requested a password reset.</p>
      <a href="${resetLink}">Reset Password</a>
      <p>This link expires in 15 minutes.</p>
    `
  })
}
