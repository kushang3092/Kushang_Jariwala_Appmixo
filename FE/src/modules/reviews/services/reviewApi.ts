import api from "../../../api/axios";
import { API_ENDPOINTS } from "../../../api/apiEndpoints";

import {
  Review,
  ReviewListResponse,
  ReviewResponse,
  CreateReviewPayload,
  UpdateReviewPayload,
} from "../types/review.types";

interface GetReviewsParams {
  page: number;
  limit: number;
  status?: string;
}

export const reviewApi = {
  getReviews: async (params: GetReviewsParams) => {
    const { data } = await api.get<ReviewListResponse>(API_ENDPOINTS.REVIEWS, {
      params,
    });

    return data;
  },

  getFlaggedReviews: async (
    page: number,
    limit: number,
    minRiskScore: number,
    status?: string,
  ) => {
    const { data } = await api.get<ReviewListResponse>(
      API_ENDPOINTS.FLAGGED_REVIEWS,
      {
        params: {
          page,
          limit,
          minRiskScore,
          ...(status && { status }),
        },
      },
    );

    return data;
  },

  createReview: async (payload: CreateReviewPayload) => {
    const { data } = await api.post<ReviewResponse>(
      API_ENDPOINTS.REVIEWS,
      payload,
    );

    return data.data;
  },

  updateReview: async (id: string, payload: UpdateReviewPayload) => {
    const { data } = await api.patch<ReviewResponse>(
      API_ENDPOINTS.REVIEW_BY_ID(id),
      payload,
    );

    return data.data;
  },

  approveReview: async (id: string) => {
    const { data } = await api.patch<ReviewResponse>(
      API_ENDPOINTS.APPROVE_REVIEW(id),
    );

    return data.data;
  },

  rejectReview: async (id: string, moderatorReason: string) => {
    const { data } = await api.patch<ReviewResponse>(
      API_ENDPOINTS.REJECT_REVIEW(id),
      { moderatorReason },
    );

    return data.data;
  },

  deleteReview: async (id: string) => {
    await api.delete(API_ENDPOINTS.REVIEW_BY_ID(id));
    return id;
  },
};
