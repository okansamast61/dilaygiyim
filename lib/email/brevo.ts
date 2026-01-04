interface BrevoConfig {
  apiKey: string
  senderEmail: string
  senderName: string
}

interface EmailOptions {
  to: string | string[]
  subject: string
  htmlContent: string
  textContent?: string
}

export class BrevoEmail {
  private config: BrevoConfig
  private apiUrl = 'https://api.brevo.com/v3'

  constructor(config: BrevoConfig) {
    this.config = config
  }

  async sendEmail(options: EmailOptions) {
    const recipients = Array.isArray(options.to)
      ? options.to.map(email => ({ email }))
      : [{ email: options.to }]

    const response = await fetch(`${this.apiUrl}/smtp/email`, {
      method: 'POST',
      headers: {
        'api-key': this.config.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: {
          email: this.config.senderEmail,
          name: this.config.senderName,
        },
        to: recipients,
        subject: options.subject,
        htmlContent: options.htmlContent,
        textContent: options.textContent || this.stripHtml(options.htmlContent),
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Email gönderilemedi')
    }

    return response.json()
  }

  private stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '')
  }
}

export function createBrevoClient() {
  return new BrevoEmail({
    apiKey: process.env.BREVO_API_KEY!,
    senderEmail: process.env.BREVO_SENDER_EMAIL!,
    senderName: process.env.BREVO_SENDER_NAME || "D'LAY",
  })
}

