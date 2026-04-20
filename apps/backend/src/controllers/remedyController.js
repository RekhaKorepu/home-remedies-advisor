const { getDb } = require('../config/db');
const { generateRemediesAction } = require('../services/aiService');

const generateRemedy = async (req, res) => {
  const { 
    patientName, age, gender, illness, symptoms, 
    duration, severity, allergies, notes 
  } = req.body;

  const userId = req.user.userId;

  if (!illness || !symptoms) {
    return res.status(400).json({ message: 'Primary illness and symptoms are required' });
  }

  try {
    // 1. Call AI Service to get remedies
    const aiResponse = await generateRemediesAction({
      patientName, age, gender, illness, symptoms, 
      duration, severity, allergies, notes
    });

    // 2. Save to Database
    const db = await getDb();
    const result = await db.run(
      `INSERT INTO remedies_history 
      (userId, patientName, age, gender, illness, symptoms, duration, severity, allergies, notes, remedies) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId, patientName, age, gender, illness, symptoms, 
        duration, severity, allergies, notes, JSON.stringify(aiResponse)
      ]
    );

    const remedyId = result.lastID;

    res.status(201).json({
      id: remedyId,
      data: aiResponse
    });
  } catch (error) {
    console.error('Generate Remedy Error:', error);
    res.status(500).json({ message: 'Failed to generate remedies. Please check your AI API key.' });
  }
};

const getRemedyById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  try {
    const db = await getDb();
    const record = await db.get(
      'SELECT * FROM remedies_history WHERE id = ? AND userId = ?',
      [id, userId]
    );

    if (!record) {
      return res.status(404).json({ message: 'Remedy record not found' });
    }

    res.json({
      ...record,
      remedies: JSON.parse(record.remedies)
    });
  } catch (error) {
    console.error('Get Remedy Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getRemedyHistory = async (req, res) => {
  const userId = req.user.userId;

  try {
    const db = await getDb();
    const records = await db.all(
      'SELECT id, patientName, illness, symptoms, severity, createdAt FROM remedies_history WHERE userId = ? ORDER BY createdAt DESC',
      [userId]
    );

    res.json(records);
  } catch (error) {
    console.error('Get History Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const deleteRemedy = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  try {
    const db = await getDb();
    const result = await db.run(
      'DELETE FROM remedies_history WHERE id = ? AND userId = ?',
      [id, userId]
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: 'Record not found or unauthorized' });
    }

    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Delete Remedy Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { generateRemedy, getRemedyById, getRemedyHistory, deleteRemedy };
