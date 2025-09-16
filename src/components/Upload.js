import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pdfService } from '../services/pdf';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError('');
    } else {
      setError('Please select a valid PDF file');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      return setError('Please select a PDF file');
    }
    
    try {
      setLoading(true);
      setError('');
      
      const formData = new FormData();
      formData.append('pdf', file);
      
      await pdfService.upload(formData);
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to upload PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-form">
        <h2>Upload PDF</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select PDF File</label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              required
            />
          </div>
          <button type="submit" disabled={loading || !file}>
            {loading ? 'Uploading...' : 'Upload PDF'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;