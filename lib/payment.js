import { loadStripe } from '@stripe/stripe-js';

export async function paymentStripeRedirect(id) {
  console.log(process.env);
  const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_KEY);
  const stripe = await stripePromise;
  await stripe.redirectToCheckout({
    sessionId: id,
  });
}
