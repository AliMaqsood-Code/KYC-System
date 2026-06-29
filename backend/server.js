const app = require('./app');
const { startHeartbeatService } = require('./services/heartbeatService');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    startHeartbeatService();
});