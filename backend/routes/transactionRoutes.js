import express from 'express';
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getTransactionSummary,
} from '../controllers/transactionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import Joi from 'joi';

const router = express.Router();

const transactionSchema = Joi.object({
  description: Joi.string().max(100).required(),
  amount: Joi.number().positive().required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().max(50).required(),
  date: Joi.date(),
});

router.use(protect);

router.get('/', getTransactions);
router.get('/summary', getTransactionSummary);
router.post('/', validateRequest(transactionSchema), createTransaction);
router.put('/:id', validateRequest(transactionSchema), updateTransaction);
router.delete('/:id', deleteTransaction);

export default router;