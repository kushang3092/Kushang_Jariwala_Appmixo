import {
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import {
  Review,
  ReviewPagination,
} from "../types/review.types";

import {
  fetchReviews,
  createReview,
  updateReview,
  approveReview,
  rejectReview,
  deleteReview,
  fetchFlaggedReviews
} from "./reviewThunks";

interface ReviewState {
  reviews: Review[];
  pagination: ReviewPagination;
  loading: boolean;
  mutationLoading: boolean;
  error: string | null;
}

const initialState: ReviewState = {
  reviews: [],
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  },
  loading: false,
  mutationLoading: false,
  error: null,
};

const reviewSlice = createSlice({
  name: "reviews",
  initialState,

  reducers: {
    clearReviewError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // Fetch reviews
    builder
      .addCase(fetchReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload.reviews;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Create review
    builder
      .addCase(createReview.pending, (state) => {
        state.mutationLoading = true;
      })
      .addCase(createReview.fulfilled, (state, action) => {
        state.mutationLoading = false;

        // Add only when on the first page
        if (state.pagination.page === 1) {
          state.reviews.unshift(action.payload);
        }

        state.pagination.total += 1;
      })
      .addCase(createReview.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error = action.payload as string;
      });

    // Update review
    builder
      .addCase(updateReview.pending, (state) => {
        state.mutationLoading = true;
      })
      .addCase(updateReview.fulfilled, (state, action) => {
        state.mutationLoading = false;

        const index = state.reviews.findIndex(
          (review) => review._id === action.payload._id
        );

        if (index !== -1) {
          state.reviews[index] = action.payload;
        }
      })
      .addCase(updateReview.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error = action.payload as string;
      });

    // Approve review
    builder
      .addCase(approveReview.pending, (state) => {
        state.mutationLoading = true;
      })
      .addCase(approveReview.fulfilled, (state, action) => {
        state.mutationLoading = false;

        const index = state.reviews.findIndex(
          (review) => review._id === action.payload._id
        );

        if (index !== -1) {
          state.reviews[index] = action.payload;
        }
      })
      .addCase(approveReview.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error = action.payload as string;
      });

    // Reject review
    builder
      .addCase(rejectReview.pending, (state) => {
        state.mutationLoading = true;
      })
      .addCase(rejectReview.fulfilled, (state, action) => {
        state.mutationLoading = false;

        const index = state.reviews.findIndex(
          (review) => review._id === action.payload._id
        );

        if (index !== -1) {
          state.reviews[index] = action.payload;
        }
      })
      .addCase(rejectReview.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error = action.payload as string;
      });


      builder
  .addCase(fetchFlaggedReviews.pending, (state) => {
    state.loading = true;
    state.error = null;
  })
  .addCase(fetchFlaggedReviews.fulfilled, (state, action) => {
    state.loading = false;
    state.reviews = action.payload.reviews;
    state.pagination = action.payload.pagination;
  })
  .addCase(fetchFlaggedReviews.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload as string;
  });
  },

  
});

export const { clearReviewError } = reviewSlice.actions;

export default reviewSlice.reducer;