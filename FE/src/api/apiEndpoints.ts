export const API_ENDPOINTS = {
  REVIEWS: "/reviews",

  FLAGGED_REVIEWS: "/reviews/flagged",

  REVIEW_BY_ID: (id: string) =>
    `/reviews/${id}`,

  APPROVE_REVIEW: (id: string) =>
    `/reviews/${id}/approve`,

  REJECT_REVIEW: (id: string) =>
    `/reviews/${id}/reject`,
};