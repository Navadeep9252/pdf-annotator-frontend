import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pdfService } from '../services/pdf';

const Dashboard = () => {
  const [pdfs, setPdfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPDFs();
  }, []);

  const fetchPDFs = async () => {
    try {
      const response = await pdfService.getMyPDFs();
      setPdfs(response.data);
    } catch (error) {
      setError('Failed to fetch PDFs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (uuid) => {
    if (!window.confirm('Are you sure you want to delete this PDF?')) return;
    
    try {
      await pdfService.deletePDF(uuid);
      setPdfs(pdfs.filter(pdf => pdf.uuid !== uuid));
    } catch (error) {
      setError('Failed to delete PDF');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>My PDF Library</h1>
        <Link to="/upload" className="btn-primary">Upload PDF</Link>
      </div>
      
      {error && <div className="error-message">{error}</div>}
      
      {pdfs.length === 0 ? (
        <div className="empty-state">
          <p>You haven't uploaded any PDFs yet.</p>
          <Link to="/upload" className="btn-primary">Upload Your First PDF</Link>
        </div>
      ) : (
        <div className="pdf-grid">
          {pdfs.map(pdf => (
            <div key={pdf.uuid} className="pdf-card">
              <div className="pdf-info">
                <h3>{pdf.originalName}</h3>
                <p>Uploaded: {new Date(pdf.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="pdf-actions">
                <Link to={`/viewer/${pdf.uuid}`} className="btn-secondary">View</Link>
                <button 
                  onClick={() => handleDelete(pdf.uuid)}
                  className="btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;