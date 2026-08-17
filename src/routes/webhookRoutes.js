import express from 'express';
import { handleCheckoutUpdated } from '../controllers/webhookController.js';

const router = express.Router();

/**
 * @route   POST /api/webhooks/checkouts
 * @desc    Shopify 'checkouts/update' webhook endpoint
 */
router.post('/checkouts', handleCheckoutUpdated);

export default router;
