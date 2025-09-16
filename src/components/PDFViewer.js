import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import { pdfService } from '../services/pdf';
import { highlightService } from '../services/highlight';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const PDFViewer = () => {
  const { uuid } = useParams();
  const [pdfInfo, setPdfInfo] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [highlights, setHighlights] = useState([]);
  const [selectedText, setSelectedText] = useState('');
  const [selectionRect, setSelectionRect] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPDF();
    fetchHighlights();
  }, [uuid]);

  const fetchPDF = async () => {
    try {
      const response = await pdfService.getPDF(uuid);
      setPdfInfo(response.data);
    } catch (error) {
      setError('Failed to load PDF');
    } finally {
      setLoading(false);
    }
  };

  const fetchHighlights = async () => {
    try {
      const response = await highlightService.getByPDF(uuid);
      setHighlights(response.data);
    } catch (error) {
      console.error('Failed to fetch highlights:', error);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection.toString().trim()) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const pageElement = document.querySelector('.react-pdf__Page');
      const pageRect = pageElement.getBoundingClientRect();
      
      setSelectedText(selection.toString());
      setSelectionRect({
        x: rect.left - pageRect.left,
        y: rect.top - pageRect.top,
        width: rect.width,
        height: rect.height,
        page: pageNumber
      });
    } else {
      setSelectedText('');
      setSelectionRect(null);
    }
  };

  const handleAddHighlight = async () => {
    if (!selectedText || !selectionRect) return;
    
    try {
      await highlightService.create({
        pdfUuid: uuid,
        page: selectionRect.page,
        text: selectedText,
        position: selectionRect
      });
      
      setSelectedText('');
      setSelectionRect(null);
      fetchHighlights(); // Refresh highlights
    } catch (error) {
      console.error('Failed to create highlight:', error);
    }
  };

  const handleDeleteHighlight = async (id) => {
    try {
      await highlightService.delete(id);
      fetchHighlights(); // Refresh highlights
    } catch (error) {
      console.error('Failed to delete highlight:', error);
    }
  };

  if (loading) return <div className="loading">Loading PDF...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!pdfInfo) return <div>PDF not found</div>;

  return (
    <div className="pdf-viewer">
      <div className="viewer-header">
        <h2>{pdfInfo.filename}</h2>
        <div className="page-controls">
          <button 
            onClick={() => setPageNumber(prev => Math.max(prev - 1, 1))}
            disabled={pageNumber <= 1}
          >
            Previous
          </button>
          <span>Page {pageNumber} of {numPages || '--'}</span>
          <button 
            onClick={() => setPageNumber(prev => Math.min(prev + 1, numPages || prev))}
            disabled={pageNumber >= numPages}
          >
            Next
          </button>
        </div>
      </div>

      {selectedText && (
        <div className="highlight-toolbar">
          <p>Selected: "{selectedText}"</p>
          <button onClick={handleAddHighlight}>Add Highlight</button>
          <button onClick={() => setSelectedText('')}>Cancel</button>
        </div>
      )}

      <div className="pdf-container" onMouseUp={handleTextSelection}>
        <Document
          file={`http://localhost:5000/uploads/${pdfInfo.path}`}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<div>Loading PDF...</div>}
        >
          <Page 
            pageNumber={pageNumber} 
            loading={<div>Loading page...</div>}
          />
        </Document>

        {/* Render highlights */}
        {highlights
          .filter(h => h.page === pageNumber)
          .map(highlight => (
            <div
              key={highlight._id}
              className="highlight-overlay"
              style={{
                left: `${highlight.position.x}px`,
                top: `${highlight.position.y}px`,
                width: `${highlight.position.width}px`,
                height: `${highlight.position.height}px`,
                backgroundColor: `${highlight.color}80` // 80 = 50% opacity
              }}
              onClick={() => handleDeleteHighlight(highlight._id)}
              title={`Click to delete: ${highlight.text}`}
            />
          ))
        }
      </div>
    </div>
  );
};

export default PDFViewer;