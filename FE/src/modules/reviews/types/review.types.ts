export type ReviewStatus =
  | "pending"
  | "approved"
  | "rejected";

export interface Review {
  _id: string;
  prodId: string;
  author: string;
  rating: number;
  description: string;
  createdAt: string;
  status: ReviewStatus;
  riskScore: number;
  flags: string[];
  moderatorReason?: string;
}

export interface CreateReviewPayload {
  prodId: string;
  author: string;
  rating: number;
  text: string;
}

export interface UpdateReviewPayload {
  text?: string;
  rating?: number;
}

export interface RejectReviewPayload {
  moderatorReason: string;
}

export interface ReviewPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ReviewListResponse {
  success: boolean;
  message: string;
  reviews: Review[];
  pagination: ReviewPagination;
}

export interface ReviewResponse {
  success: boolean;
  message: string;
  data: Review;
}