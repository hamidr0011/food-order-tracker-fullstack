const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const app = express();
app.use(cors());

const PORT = 5010;
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'task_10_food_order_history',
});

app.get('/orders', async (req, res) => {
  const [rows] = await pool.query('SELECT id, order_code, date, total_price FROM orders ORDER BY date DESC');
  res.json(rows);
});

app.listen(PORT, () => console.log(`Task 10 API running on ${PORT}`));



