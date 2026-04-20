const express = require('express');
const { 
  generateRemedy, 
  getRemedyById, 
  getRemedyHistory, 
  deleteRemedy 
} = require('../controllers/remedyController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/generate', authenticateToken, generateRemedy);
router.get('/history', authenticateToken, getRemedyHistory);
router.get('/:id', authenticateToken, getRemedyById);
router.delete('/:id', authenticateToken, deleteRemedy);

module.exports = router;
