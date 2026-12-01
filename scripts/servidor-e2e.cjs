const { carregarConfiguracao } = require('../test/validar-banco');
const { appUrl } = carregarConfiguracao();

process.env.DATABASE_URL = appUrl;
process.env.DIRECT_URL = appUrl;
process.env.JWT_SECRET = require('node:crypto').randomBytes(32).toString('hex');
process.env.TASKFLOW_PRODUCTION_SECURITY = 'false';
process.env.NODE_ENV = 'test';
process.env.CORS_ORIGIN = 'http://127.0.0.1:5178';

require('../app').listen(3018, '127.0.0.1');
