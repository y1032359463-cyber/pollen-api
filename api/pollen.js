export default async function handler(req, res) {
    const { lat, lng, days = '5' } = req.query;

    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    if (!lat || !lng) {
        return res.status(400).json({ error: 'Missing lat or lng parameter' });
    }

    const GOOGLE_API_KEY = 'AIzaSyCqWhX-k3H5kONC2WV3DtcIs8PtkwdmMH8';
    const url = `https://pollen.googleapis.com/v1/forecast:lookup?key=${GOOGLE_API_KEY}&location.latitude=${lat}&location.longitude=${lng}&days=${days}&languageCode=zh-CN`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        data._fetchTime = new Date().toISOString();
        data._cached = false;
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
