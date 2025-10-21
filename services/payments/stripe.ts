// Stripe payment integration stub for Expo
// For production, use stripe-react-native and a backend to create PaymentIntents

export const StripePayments = {
  async pay(amount: number) {
    // Simulate a payment flow
    await new Promise((r) => setTimeout(r, 800));
    return { success: true, amount } as const;
  },
};
