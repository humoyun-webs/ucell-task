import express from 'express';
import { sequelize } from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [byRegion] = await sequelize.query(
      `SELECT region, SUM(subscribers)::bigint AS total_subscribers
       FROM subscribers
       GROUP BY region
       ORDER BY region;`
    );

    const [[totalRow]] = await sequelize.query(
      `SELECT SUM(subscribers)::bigint AS total_uzbekistan FROM subscribers;`
    );

    res.json({ byRegion, totalUzbekistan: totalRow?.total_uzbekistan || 0 });
  } catch (err) {
    console.error('Report query failed:', err);
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

export default router;
