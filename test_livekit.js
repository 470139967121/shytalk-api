const { AccessToken } = require('livekit-server-sdk');
require('dotenv').config();

const apiKey = process.env.LIVEKIT_API_KEY;
const apiSecret = process.env.LIVEKIT_API_SECRET;
const url = process.env.LIVEKIT_URL;

console.log('Testing LiveKit Token Generation...');
console.log('URL:', url);
console.log('API Key:', apiKey);

if (!apiKey || !apiSecret) {
    console.error('Error: LiveKit credentials not found in .env');
    process.exit(1);
}

const at = new AccessToken(apiKey, apiSecret, {
    identity: 'test-user',
    ttl: '24h',
});

at.addGrant({
    roomJoin: true,
    room: 'test-room',
    canPublish: true,
    canSubscribe: true,
});

at.toJwt().then(token => {
    console.log('Success! Token generated:');
    console.log(token);
}).catch(err => {
    console.error('Error generating token:', err);
});
