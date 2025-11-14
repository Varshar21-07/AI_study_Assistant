// Quick test to check backend connectivity
// Run this in browser console or as a standalone test

const testBackend = async () => {
  const apiUrl = 'https://ai-study-assistant-backend.onrender.com/api';
  
  console.log('Testing backend at:', apiUrl);
  
  // Test 1: Health check
  try {
    const healthResponse = await fetch('https://ai-study-assistant-backend.onrender.com/health');
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
  } catch (err) {
    console.error('❌ Health check failed:', err);
  }
  
  // Test 2: Register endpoint
  try {
    const registerResponse = await fetch(`${apiUrl}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@gmail.com',
        password: 'test123'
      })
    });
    const registerData = await registerResponse.json();
    console.log('Register response:', registerData);
  } catch (err) {
    console.error('❌ Register test failed:', err);
  }
};

// Run the test
testBackend();
