/**
 * 🛒 Endpoint: /api/webhooks/checkouts
 * Trigger: Shopify 'checkouts/update' webhook
 */
export const handleCheckoutUpdated = async (req, res) => {
  try {
    const checkoutData = req.body;

    // Always return 200 OK immediately
    res.status(200).send('Webhook received');
    console.log("checkout recieved", JSON.stringify(checkoutData));
  } catch (error) {
    console.error('❌ Error processing checkouts/update webhook:', error);
  }
};
