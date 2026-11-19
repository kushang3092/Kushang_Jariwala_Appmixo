import mongoose from "mongoose";

import Review from "../models/reviews.js";

import type {
  CreateReviewInput,
  UpdateReviewInput,
} from "../utils/validation.js";

import { calculateRiskScore } from "../utils/calculateRiskScore.js";

interface GetReviewsParams {
  page: number;
  limit: number;
  status?: string;
}

export const createReview = async (data: CreateReviewInput) => {
  const { riskScore, flags } = calculateRiskScore(data.text);

  const review = await Review.create({
    prodId: data.prodId,
    author: data.author,
    rating: data.rating,
    description: data.text,
    riskScore,
    flags,
    status: "pending",
  });

  return review;
};

export const getReviews = async ({ page, limit, status }: GetReviewsParams) => {
  const skip = (page - 1) * limit;

  const matchStage: Record<string, any> = {};

  if (status) {
    matchStage.status = status;
  }

  const result = await Review.aggregate([
    {
      $match: matchStage,
    },
    {
      $sort: {
        createdAt: -1,
        _id: -1,
      },
    },
    {
      $facet: {
        data: [{ $skip: skip }, { $limit: limit }],
        metadata: [{ $count: "total" }],
      },
    },
  ]);

  const reviews = result[0]?.data || [];
  const total = result[0]?.metadata[0]?.total || 0;

  return {
    reviews,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const updateReview = async (id: string, data: UpdateReviewInput) => {
  const review = await Review.findById(id);

  if (!review) {
    throw new Error("Review not found");
  }

  const updatedText = data.text ?? review.description;

  const { riskScore, flags } = calculateRiskScore(updatedText);

  if (data.text !== undefined) {
    review.description = data.text;
  }

  if (data.rating !== undefined) {
    review.rating = data.rating;
  }

  review.riskScore = riskScore;
  review.flags = flags;

  await review.save();

  return review;
};

export const approveReview = async (id: string) => {
  const review = await Review.findById(id);

  if (!review) {
    throw new Error("Review not found");
  }

  review.status = "approved";
  review.moderatorReason = undefined;

  await review.save();

  return review;
};

export const rejectReview = async (id: string, moderatorReason: string) => {
  const review = await Review.findById(id);

  if (!review) {
    throw new Error("Review not found");
  }

  review.status = "rejected";
  review.moderatorReason = moderatorReason;

  await review.save();

  return review;
};

interface FlaggedReviewParams {
  page: number;
  limit: number;
  minRiskScore: number;
  status?: string;
}

export const getFlaggedReviews = async ({
  page,
  limit,
  minRiskScore,
  status,
}: FlaggedReviewParams) => {
  const skip = (page - 1) * limit;

  const matchStage: Record<string, any> = {
    riskScore: { $gt: minRiskScore },
  };

  if (status) {
    matchStage.status = status;
  }

  const result = await Review.aggregate([
    {
      $match: matchStage,
    },
    {
      $sort: {
        riskScore: -1,
        createdAt: -1,
      },
    },
    {
      $facet: {
        data: [
          { $skip: skip },
          { $limit: limit },
        ],
        metadata: [
          { $count: "total" },
        ],
      },
    },
  ]);

  const reviews = result[0]?.data || [];
  const total = result[0]?.metadata[0]?.total || 0;

  return {
    reviews,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};
