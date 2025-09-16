import api from './api';

export const highlightService = {
  create: (highlightData) => api.post('/highlight', highlightData),
  getByPDF: (pdfUuid) => api.get(`/highlight/${pdfUuid}`),
  delete: (id) => api.delete(`/highlight/${id}`),
};