import ReactMarkdown from 'react-markdown';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mistral } from '@mistralai/mistralai';

const client = new Mistral({ apiKey: process.env.REACT_APP_MISTRAL_API_KEY });

function BylawChecker() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    city: '',
    plotSize: '',
    buildingType: '',
    floors: ''
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    setResult('');

    const prompt = `You are an expert on Indian building bylaws and NBC regulations.
    
    User wants to build in ${formData.city}:
    - Plot Size: ${formData.plotSize} square meters
    - Building Type: ${formData.buildingType}
    - Number of Floors: ${formData.floors}
    
    Provide:
    1. FAR (Floor Area Ratio) allowed
    2. Ground Coverage percentage
    3. Front, Side and Rear setbacks (in meters)
    4. Maximum height allowed
    5. Parking requirements
    6. Any special rules
    
    Be specific and format clearly with headings.`;

    try {
      const response = await client.chat.complete({
        model: 'mistral-small-latest',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3
      });
      setResult(response.choices[0].message.content);
    } catch (err) {
      setResult('Error: ' + err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '20px', cursor: 'pointer' }}>← Back</button>
      <h1>📋 Bylaw Checker</h1>
      <p style={{ color: '#555' }}>Enter your plot details to get building bylaws instantly</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px' }}>
        <input placeholder="City (e.g. Delhi, Mumbai, Bangalore)"
          style={{ padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ddd' }}
          onChange={e => setFormData({ ...formData, city: e.target.value })} />

        <input placeholder="Plot Size (in square meters)"
          style={{ padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ddd' }}
          onChange={e => setFormData({ ...formData, plotSize: e.target.value })} />

        <select style={{ padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ddd' }}
          onChange={e => setFormData({ ...formData, buildingType: e.target.value })}>
          <option value="">Select Building Type</option>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
          <option value="Mixed Use">Mixed Use</option>
          <option value="Industrial">Industrial</option>
        </select>

        <input placeholder="Number of Floors"
          style={{ padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ddd' }}
          onChange={e => setFormData({ ...formData, floors: e.target.value })} />

        <button onClick={handleCheck}
          style={{ padding: '14px', fontSize: '18px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
          {loading ? 'Checking...' : 'Check Bylaws →'}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: '40px', padding: '20px', background: '#f9f9f9', borderRadius: '12px', whiteSpace: 'pre-wrap' }}>
          <h3>📊 Results:</h3>
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default BylawChecker;