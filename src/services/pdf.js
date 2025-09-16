import api from './api';

export const pdfService = {
  upload: (formData) => api.post('/pdf/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  getMyPDFs: () => api.get('/pdf/my-pdfs'),
  getPDF: (uuid) => api.get(`/pdf/${uuid}`),
  deletePDF: (uuid) => api.delete(`/pdf/${uuid}`),
};