/***
 * Adapter design pattern
 *
 * converts the interface of a class into another interface clients expect. Adapter lets classes work together that couldn't otherwise because of incompatible interfaces.
 *
 */

// Target interface

class PaymentProcessor {
  pay(amountInDollars) {
    throw new Error("Bu metod implement edilməlidir");
  }
}

// Adaptee

class StripeAPI {
  makePayment(amountInCents) {
    console.log(`Stripe: ${amountInCents} sent kredit kartından çıxarıldı`);
  }
}

class StripeAdapter extends PaymentProcessor {
  constructor(stripeAPI) {
    super();
    this.stripeAPI = stripeAPI;
  }

  pay(amountInCents) {
    const amount = amountInCents * 100;
    this.pay(amount);
  }
}

const stripe = new StripeAPI();
const processor = new StripeAdapter(stripe);
