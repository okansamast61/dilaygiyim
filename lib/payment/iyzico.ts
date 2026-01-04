import crypto from 'crypto'

interface IyzicoConfig {
  apiKey: string
  secretKey: string
  baseUrl: string
  isTestMode: boolean
}

interface PaymentRequest {
  price: number
  paidPrice: number
  currency: string
  installment: number
  paymentCard: {
    cardHolderName: string
    cardNumber: string
    expireMonth: string
    expireYear: string
    cvc: string
  }
  buyer: {
    id: string
    name: string
    surname: string
    gsmNumber: string
    email: string
    identityNumber: string
    registrationAddress: string
    city: string
    country: string
    zipCode: string
  }
  billingAddress: {
    contactName: string
    city: string
    country: string
    address: string
    zipCode: string
  }
  shippingAddress: {
    contactName: string
    city: string
    country: string
    address: string
    zipCode: string
  }
  basketItems: Array<{
    id: string
    name: string
    category1: string
    itemType: string
    price: number
  }>
}

export class IyzicoPayment {
  private config: IyzicoConfig

  constructor(config: IyzicoConfig) {
    this.config = config
  }

  private generateAuthorizationString(requestString: string): string {
    const randomString = crypto.randomBytes(8).toString('hex')
    const hash = crypto
      .createHmac('sha256', this.config.secretKey)
      .update(requestString + randomString)
      .digest('base64')

    return `IYZWS ${this.config.apiKey}:${hash}`
  }

  async createPayment(request: PaymentRequest) {
    const url = `${this.config.baseUrl}/payment/auth`

    const requestBody = {
      locale: 'tr',
      conversationId: crypto.randomBytes(16).toString('hex'),
      price: request.price.toFixed(2),
      paidPrice: request.paidPrice.toFixed(2),
      currency: request.currency,
      installment: request.installment,
      paymentCard: request.paymentCard,
      buyer: request.buyer,
      billingAddress: request.billingAddress,
      shippingAddress: request.shippingAddress,
      basketItems: request.basketItems,
    }

    const requestString = JSON.stringify(requestBody)
    const authorization = this.generateAuthorizationString(requestString)

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authorization,
        'x-iyzi-client-version': 'iyzipay-node-2.0.50',
      },
      body: requestString,
    })

    return response.json()
  }

  async retrievePayment(paymentId: string) {
    const url = `${this.config.baseUrl}/payment/retrieve`

    const requestBody = {
      locale: 'tr',
      paymentId,
    }

    const requestString = JSON.stringify(requestBody)
    const authorization = this.generateAuthorizationString(requestString)

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authorization,
        'x-iyzi-client-version': 'iyzipay-node-2.0.50',
      },
      body: requestString,
    })

    return response.json()
  }
}

export function createIyzicoClient() {
  return new IyzicoPayment({
    apiKey: process.env.IYZICO_API_KEY!,
    secretKey: process.env.IYZICO_SECRET_KEY!,
    baseUrl: process.env.IYZICO_BASE_URL || 'https://api.iyzipay.com',
    isTestMode: process.env.IYZICO_TEST_MODE === 'true',
  })
}

