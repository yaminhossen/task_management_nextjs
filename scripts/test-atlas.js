// Enhanced MongoDB Atlas connection test
const mongoose = require('mongoose');

async function testAtlasConnection() {
  try {
    console.log('🔄 Testing MongoDB Atlas connection...');
    
    // Get connection string from environment
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/task_management';
    console.log(`📡 Connecting to: ${mongoUri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')}`);
    
    await mongoose.connect(mongoUri);
    
    console.log('✅ Successfully connected to MongoDB Atlas!');
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    
    console.log('\n📋 Collections in database:');
    if (collections.length === 0) {
      console.log('   📂 No collections yet (will be created automatically)');
      console.log('   👆 Collections will be created when you:');
      console.log('      - Register first user → creates "users" collection');
      console.log('      - Create first task → creates "tasks" collection');
    } else {
      collections.forEach(collection => {
        console.log(`   📁 ${collection.name}`);
      });
    }
    
    // Show database info
    const admin = mongoose.connection.db.admin();
    const serverStatus = await admin.serverStatus();
    
    console.log('\n🛠️ Database Info:');
    console.log(`   Database: ${mongoose.connection.name}`);
    console.log(`   MongoDB Version: ${serverStatus.version}`);
    console.log(`   Host: ${serverStatus.host}`);
    
    // Test write operation (create temporary test)
    console.log('\n🧪 Testing write permissions...');
    const testCollection = mongoose.connection.db.collection('connection_test');
    await testCollection.insertOne({ test: true, timestamp: new Date() });
    await testCollection.deleteOne({ test: true });
    console.log('✅ Write permissions confirmed');
    
    await mongoose.disconnect();
    console.log('\n🎉 MongoDB Atlas is ready for your Task Management System!');
    
  } catch (error) {
    console.error('❌ MongoDB Atlas Connection Error:');
    console.error(error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('\n🔐 Authentication Issue:');
      console.log('   1. Check username/password in connection string');
      console.log('   2. Ensure database user exists in Atlas');
      console.log('   3. Verify user has correct permissions');
    }
    
    if (error.message.includes('IP')) {
      console.log('\n🌐 Network Access Issue:');
      console.log('   1. Go to Network Access in Atlas');
      console.log('   2. Add your current IP address');
      console.log('   3. Or allow access from anywhere (0.0.0.0/0) for testing');
    }
    
    console.log('\n📖 Complete setup guide: https://docs.mongodb.com/atlas/getting-started/');
  }
}

testAtlasConnection();
