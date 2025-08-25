// Test MongoDB connection and show collections
const mongoose = require('mongoose');

async function testConnection() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    
    await mongoose.connect('mongodb://localhost:27017/task_management');
    
    console.log('✅ Connected to MongoDB successfully!');
    
    // List all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    
    console.log('\n📋 Current Collections:');
    if (collections.length === 0) {
      console.log('   No collections yet - they will be created when you add data');
    } else {
      collections.forEach(collection => {
        console.log(`   - ${collection.name}`);
      });
    }
    
    // Show database stats
    const stats = await mongoose.connection.db.stats();
    console.log('\n📊 Database Stats:');
    console.log(`   Database: ${stats.db}`);
    console.log(`   Collections: ${stats.collections}`);
    console.log(`   Documents: ${stats.objects}`);
    
    await mongoose.disconnect();
    console.log('\n✅ Test completed successfully!');
    
  } catch (error) {
    console.error('❌ MongoDB Connection Error:');
    console.error(error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Solutions:');
      console.log('   1. Install MongoDB: https://www.mongodb.com/try/download/community');
      console.log('   2. Start MongoDB service');
      console.log('   3. Or use MongoDB Atlas (cloud): https://cloud.mongodb.com');
    }
  }
}

testConnection();
