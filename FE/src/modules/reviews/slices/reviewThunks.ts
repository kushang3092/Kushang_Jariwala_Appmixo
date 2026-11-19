import { createAsyncThunk } from "@reduxjs/toolkit";

import { reviewApi } from "../services/reviewApi";

import {
  CreateReviewPayload,
  UpdateReviewPayload,
} from "../types/review.types";

export const fetchReviews = createAsyncThunk(
  "reviews/fetchReviews",
  async (
    params: {
      page: number;
      limit: number;
      status?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      return await reviewApi.getReviews(params);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createReview = createAsyncThunk(
  "reviews/createReview",
  async (
    payload: CreateReviewPayload,
    { rejectWithValue }
  ) => {
    try {
      return await reviewApi.createReview(payload);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateReview = createAsyncThunk(
  "reviews/updateReview",
  async (
    { id, payload }: {
      id: string;
      payload: UpdateReviewPayload;
    },
    { rejectWithValue }
  ) => {
    try {
      return await reviewApi.updateReview(id, payload);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const approveReview = createAsyncThunk(
  "reviews/approveReview",
  async (id: string, { rejectWithValue }) => {
    try {
      return await reviewApi.approveReview(id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const rejectReview = createAsyncThunk(
  "reviews/rejectReview",
  async (
    { id, moderatorReason }: {
      id: string;
      moderatorReason: string;
    },
    { rejectWithValue }
  ) => {
    try {
      return await reviewApi.rejectReview(
        id,
        moderatorReason
      );
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteReview = createAsyncThunk(
  "reviews/deleteReview",
  async (id: string, { rejectWithValue }) => {
    try {
      return await reviewApi.deleteReview(id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchFlaggedReviews = createAsyncThunk(
  "reviews/fetchFlaggedReviews",
  async (
    params: {
      page: number;
      limit: number;
      minRiskScore: number;
      status?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      return await reviewApi.getFlaggedReviews(
        params.page,
        params.limit,
        params.minRiskScore,
        params.status
      );
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);