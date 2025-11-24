import express from 'express';
import {
  getExamples,
  getExample,
  createExample,
  updateExample,
  deleteExample
} from '../controllers/exampleController.js';

const router = express.Router();

router.get('/', getExamples);
router.get('/:id', getExample);
router.post('/', createExample);
router.put('/:id', updateExample);
router.delete('/:id', deleteExample);

export default router;
