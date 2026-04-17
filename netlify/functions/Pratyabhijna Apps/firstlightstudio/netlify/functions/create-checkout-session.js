const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { couponCode } = JSON.parse(event.body || '{}');

    const sessionConfig = {
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'aud',
            product_data: {
              name: 'SURYA',
              description: 'The Twelve Names of the Sun — a guided practice app from The First Light Studio',
            },
            unit_amount: 2000, // $20.00 AUD in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: 'https://thefirstlight.studio/surya/success.html',
      cancel_url: 'https://thefirstlight.studio/surya',
      allow_promotion_codes: true,
    };

    // If a coupon code was passed, apply it
    if (couponCode) {
      try {
        const promotionCodes = await stripe.promotionCodes.list({
          code: couponCode,
          active: true,
          limit: 1,
        });
        if (promotionCodes.data.length > 0) {
          sessionConfig.discounts = [{ promotion_code: promotionCodes.data[0].id }];
          // Remove allow_promotion_codes when manually applying
          delete sessionConfig.allow_promotion_codes;
        }
      } catch (e) {
        // Invalid code - just proceed without discount
      }
    }

    const session = await stripe.checkout.sessions.create(sessionConfig);

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: session.url }),
    };
  } catch (error) {
    console.error('Stripe error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
