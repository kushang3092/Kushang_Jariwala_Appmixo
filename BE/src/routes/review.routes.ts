
import { Router } from "express";

import * as reviewController from "../controllers/review.controller.js";

import validate from "../middlewares/validate.middleware.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
  createReviewSchema,
  updateReviewSchema,
  rejectReviewSchema,
  reviewIdSchema,
  getReviewsSchema,
  getFlaggedReviewsSchema,
} from "../utils/validation.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Review moderation APIs
 */

/**
 * @swagger
 * /api/reviews:
 *   post:
 *     summary: Create a new review
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateReview'
 *     responses:
 *       201:
 *         description: Review created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post(
  "/",
  validate(createReviewSchema),
  asyncHandler(reviewController.createReview)
);

/**
 * @swagger
 * /api/reviews:
 *   get:
 *     summary: Get all reviews with pagination and status filtering
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of records per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, approved, rejected]
 *         description: Filter reviews by status
 *     responses:
 *       200:
 *         description: Reviews fetched successfully
 *       400:
 *         description: Invalid query parameters
 */
router.get(
  "/",
  validate(getReviewsSchema),
  asyncHandler(reviewController.getReviews)
);

/**
 * @swagger
 * /api/reviews/flagged:
 *   get:
 *     summary: Get flagged reviews with risk score and status filters
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: minRiskScore
 *         schema:
 *           type: number
 *           minimum: 0
 *           maximum: 100
 *           default: 60
 *         description: Returns reviews with riskScore strictly greater than this value
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, approved, rejected]
 *         description: Optional status filter
 *     responses:
 *       200:
 *         description: Flagged reviews fetched successfully
 *       400:
 *         description: Invalid query parameters
 */
router.get(
  "/flagged",
  validate(getFlaggedReviewsSchema),
  asyncHandler(reviewController.getFlaggedReviews)
);

/**
 * @swagger
 * /api/reviews/{id}/approve:
 *   patch:
 *     summary: Approve a review
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB review ID
 *     responses:
 *       200:
 *         description: Review approved successfully
 *       400:
 *         description: Invalid review ID
 *       404:
 *         description: Review not found
 */
router.patch(
  "/:id/approve",
  validate(reviewIdSchema),
  asyncHandler(reviewController.approveReview)
);

/**
 * @swagger
 * /api/reviews/{id}/reject:
 *   patch:
 *     summary: Reject a review
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB review ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RejectReview'
 *     responses:
 *       200:
 *         description: Review rejected successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Review not found
 */
router.patch(
  "/:id/reject",
  validate(rejectReviewSchema),
  asyncHandler(reviewController.rejectReview)
);

/**
 * @swagger
 * /api/reviews/{id}:
 *   patch:
 *     summary: Update review text or rating
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB review ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateReview'
 *     responses:
 *       200:
 *         description: Review updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Review not found
 */
router.patch(
  "/:id",
  validate(updateReviewSchema),
  asyncHandler(reviewController.updateReview)
);

export default router;
