import type { Request, Response } from "express";

import * as reviewService from "../services/review.service.js";
import AppError from "../utils/AppError.js";

// POST: Create review
export const createReview = async (req: Request, res: Response) => {
  const review = await reviewService.createReview(req.body);

  res.status(201).json({
    success: true,
    message: "Review created successfully",
    data: review,
  });
};

// GET: Get all reviews
export const getReviews = async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const status = req.query.status as string | undefined;

  const result = await reviewService.getReviews({
    page,
    limit,
    status,
  });

  res.status(200).json({
    success: true,
    message: "Reviews fetched successfully",
    ...result,
  });
};

// PATCH: Update review
export const updateReview = async (req: Request, res: Response) => {
  const review = await reviewService.updateReview(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: "Review updated successfully",
    data: review,
  });
};

// PATCH: Approve review
export const approveReview = async (req: Request, res: Response) => {
  const review = await reviewService.approveReview(req.params.id);

  res.status(200).json({
    success: true,
    message: "Review approved successfully",
    data: review,
  });
};

// PATCH: Reject review
export const rejectReview = async (req: Request, res: Response) => {
  const { moderatorReason } = req.body;

  const review = await reviewService.rejectReview(
    req.params.id,
    moderatorReason,
  );

  res.status(200).json({
    success: true,
    message: "Review rejected successfully",
    data: review,
  });
};

// GET: Get flagged reviews
export const getFlaggedReviews = async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const minRiskScore = Number(req.query.minRiskScore ?? 60);

  const status = req.query.status as
    | "pending"
    | "approved"
    | "rejected"
    | undefined;

  const result = await reviewService.getFlaggedReviews({
    page,
    limit,
    minRiskScore,
    status,
  });

  res.status(200).json({
    success: true,
    message: "Flagged reviews fetched successfully",
    ...result,
  });
};
