import dotenv from 'dotenv';
import path from 'path';
import App from './config/app';
import { UserAdmin } from './utils';

dotenv.config({
  path: path.resolve('.env')
});

const PORT = process.env.PORT || 3000;

const app = new App().express;

const server = app.listen(PORT, () => {
  UserAdmin();
  console.log(`Server is running on port ${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});
