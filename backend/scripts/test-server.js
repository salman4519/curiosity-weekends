// Simple test script to verify the server is working
const http = require('http');

const testEndpoints = [
  'http://localhost:3000/api/health',
  'http://localhost:3000/api/lab-status',
  'http://localhost:3000/api/checklist'
];

console.log('Testing API endpoints...\n');

testEndpoints.forEach((url, index) => {
  setTimeout(() => {
    http.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log(`✅ ${url}`);
        console.log(`   Status: ${res.statusCode}`);
        try {
          const json = JSON.parse(data);
          console.log(`   Response: ${JSON.stringify(json).substring(0, 100)}...`);
        } catch (e) {
          console.log(`   Response: ${data.substring(0, 100)}...`);
        }
        console.log('');
      });
    }).on('error', (err) => {
      console.log(`❌ ${url}`);
      console.log(`   Error: ${err.message}`);
      console.log('   Make sure the server is running (npm start)');
      console.log('');
    });
  }, index * 500);
});

