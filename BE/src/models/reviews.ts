import mongoose, { Document, Schema } from "mongoose";

export type ReviewStatus = "pending" | "approved" | "rejected";

export interface IReview extends Document {
  prodId: string;
  author: string;
  rating: number;
  description: string;
  createdAt: Date;
  status: ReviewStatus;
  riskScore: number;
  flags: string[];
  moderatorReason?: string;
}

const reviewSchema = new Schema<IReview>(
  {
    prodId: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    riskScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      default: 0,
    },

    flags: {
      type: [String],
      default: [],
    },

    moderatorReason: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
);

reviewSchema.index({ prodId: 1 });
reviewSchema.index({ riskScore: -1, createdAt: -1 });

const Review = mongoose.model<IReview>("Review", reviewSchema);

export default Review;
