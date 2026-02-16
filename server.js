const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

app.use(cors());
app.use(express.json());

// בדיקת חיים לשרת
app.get('/ping', (req, res) => res.send('Server is Up!'));

app.post('/get-trades', async (req, res) => {
    const { username, password } = req.body;
    try {
        // כאן מתבצע החיבור האמיתי ל-API של Tradovate
        // לצורך הדוגמה, השרת מחזיר נתונים (תחליף ב-Logic של ה-API שלך)
        const mockData = [
            { symbol: 'NQ', price: 150, qty: 2 },
            { symbol: 'ES', price: -50, qty: 1 }
        ];
        res.json(mockData);
    } catch (error) {
        res.status(500).json({ error: 'Tradovate Connection Failed' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));