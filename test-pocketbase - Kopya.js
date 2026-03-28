// PocketBase Test Script
// Run this script to test PocketBase integration

const testPocketBaseIntegration = async () => {
  console.log('Testing PocketBase Integration...');
  
  // Test 1: Check if PocketBase is running
  try {
    const response = await fetch('http://127.0.0.1:8090/api/health');
    if (response.ok) {
      console.log('✅ PocketBase is running');
    } else {
      console.log('❌ PocketBase is not responding correctly');
      return;
    }
  } catch (error) {
    console.log('❌ Cannot connect to PocketBase. Make sure it\'s running on http://127.0.0.1:8090');
    return;
  }

  // Test 2: Test authentication with PIN
  try {
    const authResponse = await fetch('http://127.0.0.1:8090/api/collections/users/auth-with-pin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        pin: '1234', // Replace with actual PIN
        isAdmin: false
      })
    });

    if (authResponse.ok) {
      const authData = await authResponse.json();
      console.log('✅ PIN authentication works');
      console.log('User:', authData.record.ekipKodu);
    } else {
      console.log('❌ PIN authentication failed');
    }
  } catch (error) {
    console.log('❌ Error testing PIN authentication:', error.message);
  }

  // Test 3: Test report submission
  try {
    const reportResponse = await fetch('http://127.0.0.1:8090/api/collections/reports/records', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
      },
      body: JSON.stringify({
        ekipKodu: 'TEST',
        hizmetNo: '123456',
        saha: 'Test',
        kutu: 'Test',
        sorunTipi: 'Test',
        aciklama: 'Test report',
        timestamp: new Date().toISOString()
      })
    });

    if (reportResponse.ok) {
      console.log('✅ Report submission works');
    } else {
      console.log('❌ Report submission failed');
    }
  } catch (error) {
    console.log('❌ Error testing report submission:', error.message);
  }

  console.log('PocketBase integration test completed.');
};

// Run the test
testPocketBaseIntegration();