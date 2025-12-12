const API_URL = 'http://localhost:8000/api';

export const api = {
  async getDocuments() {
    const response = await fetch(`${API_URL}/documents`);
    if (!response.ok) throw new Error('Failed to fetch documents');
    return response.json();
  },

  async getDocument(id) {
    const response = await fetch(`${API_URL}/documents/${id}`);
    if (!response.ok) throw new Error('Failed to fetch document');
    return response.json();
  },

  async generateDocument(documentId, data) {
    const response = await fetch(`${API_URL}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        document_id: documentId,
        data: data,
      }),
    });

    if (!response.ok) throw new Error('Failed to generate document');
    return response.blob();
  }
};
