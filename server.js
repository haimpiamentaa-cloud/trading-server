const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

app.use(cors());
app.use(express.json());

// בדיקת תקינות שהשרת באוויר
app.get('/ping', (req, res) => res.send('pong'));

app.post('/get-trades', async (req, res) => {
    const { username, password, appId, appSecret } = req.body;

    if (!username || !password || !appId || !appSecret) {
        return res.status(400).json({ error: 'Missing information' });
    }

    try {
        // 1. קבלת טוקן מטריידובייט (דמו)
        const authRes = await axios.post('https://demo.tradovateapi.com/v1/auth/accesstoken', {
            name: username,
            password: password,
            appId: appId,
            appSecret: appSecret
        });

        const token = authRes.data.accessToken;

        // 2. קבלת רשימת חשבונות
        const accountsRes = await axios.get('https://demo.tradovateapi.com/v1/account/list', {
            headers: { Authorization: `Bearer ${token}` }
        });

        const accountId = accountsRes.data[0].id;

        // 3. משיכת עסקאות
        const fillsRes = await axios.get(`https://demo.tradovateapi.com/v1/fill/list?accountId=${accountId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        res.json(fillsRes.data);

    } catch (error) {
        console.error("Tradovate Error:", error.response?.data || error.message);
        res.status(500).json({ error: 'Connection to Tradovate failed' });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
