import { z } from "zod";

export const createReviewSchema = z.object({
  body: z.object({
    prodId: z.string().trim().min(1),
    author: z.string().trim().min(1),
    rating: z.number().min(1).max(5),
    text: z.string().trim().min(1).max(5000),
  }),
});

export const updateReviewSchema = z.object({
  body: z.object({
    text: z.string().trim().min(1).max(5000).optional(),
    rating: z.number().min(1).max(5).optional(),
  }).refine(
    (data) =>
      data.text !== undefined ||
      data.rating !== undefined,
    {
      message: "At least one field is required",
    }
  ),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid review ID"),
  }),
});

export const rejectReviewSchema = z.object({
  body: z.object({
    moderatorReason: z.string().trim().min(1).max(1000),
  }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid review ID"),
  }),
});

export const reviewIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid review ID"),
  }),
});

export const getReviewsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    status: z.enum(["pending", "approved", "rejected"]).optional(),
  }),
});

export const getFlaggedReviewsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    minRiskScore: z.coerce.number().min(0).max(100).default(60),
    status: z.enum(["pending", "approved", "rejected"]).optional(),
  }),
});

export type CreateReviewInput = z.infer<
  typeof createReviewSchema
>["body"];

export type UpdateReviewInput = z.infer<
  typeof updateReviewSchema
>["body"];