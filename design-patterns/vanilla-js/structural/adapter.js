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
    this.stripeAPI.makePayment(amount);
  }
}

const stripe = new StripeAPI();
const processor = new StripeAdapter(stripe);


class PayPalApi{
  sendPayment(amount, currency) {
    console.log(`PayPal: ${amount} ${currency} göndərildi`);
  }
}

class PayPalAdapter extends PaymentProcessor {
  constructor(paypal){
    super();
    this.paypal = paypal;
  }
  pay(amountInDollars) {
    this.paypal.sendPayment(amountInDollars, "USD");
  }
}

function checkout(paymentProcessor , amount){
  paymentProcessor.pay(amount);
}

const paypal = new PayPalApi();
const paypalAdapter = new PayPalAdapter(paypal);

checkout(processor, 50); // Stripe: 5000 sent from credit card
checkout(paypalAdapter, 75); // PayPal: 75 USD sent