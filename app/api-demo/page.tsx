'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function APIDemo() {
  const [result, setResult] = useState<any>(null);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/secret', {
        headers: {
          'x-api-key': apiKey
        }
      });
      const data = await res.json();
      setResult({ status: res.status, data });
    } catch (error: any) {
      setResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Home
      </Link>

      <h1 style={{ marginBottom: '10px' }}>Secure API Demo</h1>
      <p style={{ color: '#666', marginBottom: '40px' }}>
        Test the protected API endpoint with middleware authentication
      </p>

      <div style={{ 
        padding: '30px', 
        backgroundColor: 'white', 
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px' }}>Test API Endpoint</h2>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            API Key:
          </label>
          <input
            type="text"
            placeholder="Enter API key (hint: my-super-secret-key-12345)"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            style={{ 
              padding: '12px', 
              width: '100%', 
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '14px'
            }}
          />
        </div>

        <button 
          onClick={testAPI}
          disabled={loading}
          style={{ 
            padding: '12px 24px',
            backgroundColor: loading ? '#ccc' : '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Testing...' : 'Test API'}
        </button>

        {result && (
          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '15px' }}>Response:</h3>
            <pre style={{ 
              padding: '20px', 
              backgroundColor: result.status === 200 ? '#f0fff4' : '#fff5f5',
              border: result.status === 200 ? '1px solid #27ae60' : '1px solid #e74c3c',
              borderRadius: '5px',
              overflow: 'auto',
              fontSize: '14px'
            }}>
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <div style={{
        marginTop: '40px',
        padding: '30px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px'
      }}>
        <h2 style={{ marginBottom: '20px' }}>How it works</h2>
        <ol style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
          <li>The <code>/api/secret</code> endpoint is protected by middleware</li>
          <li>Middleware checks for <code>x-api-key</code> header</li>
          <li>If the key matches the secret, request is allowed</li>
          <li>Otherwise, returns 401 Unauthorized</li>
        </ol>

        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '5px'
        }}>
          <strong>💡 Tip:</strong> Try using the key: <code>my-super-secret-key-12345</code>
        </div>
      </div>
    </div>
  );
}
