import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/database.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`\n${'='.repeat(50)}`);
      console.log(`✓ SOLVER Server running on port ${PORT}`);
      console.log(`✓ API Version: ${process.env.API_VERSION || 'v1'}`);
      console.log(`✓ Environment: ${process.env.NODE_ENV || 'production'}`);
      console.log(`${'='.repeat(50)}\n`);
    });
  } catch (error) {
    console.error(`✗ Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
