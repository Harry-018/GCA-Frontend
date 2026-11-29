import API from "../api/api.js";

// GET /api/faqs
export const getFaqs = async () => {
  const response = await API.get("/api/faqs");

  return response.data;
};

// GET /api/faqs/public
export const getActiveFaqs = async () => {
  const response = await API.get("/api/faqs/public");

  return response.data;
};

// POST /api/faqs
export const createFaq = async (data) => {
  const response = await API.post("/api/faqs", data);

  return response.data;
};

// PUT /api/faqs/:faq_id
export const editFaq = async (faq_id, data) => {
  const response = await API.put(`/api/faqs/${faq_id}`, data);

  return response.data;
};

// DELETE /api/faqs/:faq_id
export const deleteFaq = async (faq_id) => {
  const response = await API.delete(`/api/faqs/${faq_id}`);

  return response.data;
};
