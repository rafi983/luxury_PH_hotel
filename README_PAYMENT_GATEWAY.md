# Payment Gateway Integration Guide

## Current Status

**Payment Gateway: NOT FULLY IMPLEMENTED**

Currently, the application collects payment information (card details, payment method) but does not process actual payments. Payment information is stored in the database for reference.

## Payment Gateway Options

To integrate a real payment gateway, you have several options:

### 1. Stripe (Recommended)
- Most popular and secure
- Easy integration with Node.js
- Supports multiple payment methods
- Excellent documentation

### 2. PayPal
- Widely recognized
- Good for international payments
- Supports PayPal accounts and cards

### 3. PayMongo (Philippines)
- Local payment gateway for Philippines
- Supports local payment methods (GCash, PayMaya, etc.)

## Implementation Steps (Stripe Example)

### Backend Setup

1. **Install Stripe SDK:**
```bash
cd server
npm install stripe
```

2. **Add Stripe keys to `.env`:**
```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

3. **Create Payment Controller** (`server/src/controllers/paymentController.ts`):
```typescript
import Stripe from 'stripe';
import { config } from '../config/environment.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20.acacia',
});

export const createPaymentIntent = async (req, res, next) => {
  try {
    const { amount, currency = 'usd', bookingId } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      metadata: { bookingId },
    });

    res.status(200).json({
      status: 'success',
      data: {
        clientSecret: paymentIntent.client_secret,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const confirmPayment = async (req, res, next) => {
  try {
    const { paymentIntentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    res.status(200).json({
      status: 'success',
      data: {
        payment: paymentIntent,
      },
    });
  } catch (error) {
    next(error);
  }
};
```

### Frontend Setup

1. **Install Stripe.js:**
```bash
cd client
npm install @stripe/stripe-js @stripe/react-stripe-js
```

2. **Update BookingPage** to use Stripe Elements

3. **Create payment route** in `server/src/routes/payment.ts`

## Current Payment Flow

1. User fills booking form with payment details
2. Payment information is stored in `paymentInfo` field of booking
3. Booking is created with status 'pending'
4. **Manual confirmation required** - no automatic payment processing

## Next Steps

To implement real payments:
1. Choose a payment gateway (Stripe recommended)
2. Create payment routes and controllers
3. Integrate payment SDK in frontend
4. Update booking flow to process payment before confirmation
5. Add webhook handlers for payment status updates

## Security Notes

- Never store full card numbers in database
- Use PCI-compliant payment processors
- Store only last 4 digits for reference
- Use HTTPS for all payment-related requests
- Implement proper error handling

