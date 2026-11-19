import { useCallback, useEffect, useState } from "react";
import type { ReactNode, ChangeEvent } from "react";

import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  Grid,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Pagination,
  CircularProgress,
  Alert,
} from "@mui/material";

import {
  Add,
  RateReviewOutlined,
  WarningAmberOutlined,
  CheckCircleOutlined,
} from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "../../../hooks/hooks";

import {
  fetchReviews,
  approveReview,
  fetchFlaggedReviews,
} from "../slices/reviewThunks";
import RiskScoreFilterModal from "../components/RiskScoreFilterModal";

import type { Review } from "../types/review.types";

import ReviewTable from "../components/ReviewTable";
import ReviewFormModal from "../components/ReviewFormModal";
import ReviewDetailsDrawer from "../components/ReviewDetailsDrawer";
import RejectReviewModal from "../components/RejectReviewModal";

const StatCard = ({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
}) => (
  <Paper variant="outlined" sx={{ p: 2.5, height: "100%" }}>
    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
      <Box>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>

        <Typography variant="h4" sx={{ mt: 1 }}>
          {value}
        </Typography>
      </Box>

      <Box
        sx={{
          width: 42,
          height: 42,
          display: "grid",
          placeItems: "center",
          bgcolor: color,
          borderRadius: 2,
        }}
      >
        {icon}
      </Box>
    </Stack>
  </Paper>
);

const ReviewsPage = () => {
  const dispatch = useAppDispatch();

  const { reviews, pagination, loading, mutationLoading, error } =
    useAppSelector((state) => state.reviews);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [status, setStatus] = useState("all");
  const [riskModalOpen, setRiskModalOpen] = useState(false);

  const [minRiskScore, setMinRiskScore] = useState(60);

  const [viewMode, setViewMode] = useState<"all" | "flagged">("all");

  const [formOpen, setFormOpen] = useState(false);

  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectId, setRejectId] = useState<string | null>(null);

  const loadReviews = useCallback(() => {
    if (viewMode === "flagged") {
      dispatch(
        fetchFlaggedReviews({
          page,
          limit,
          minRiskScore,
          ...(status !== "all" && { status }),
        }),
      );
    } else {
      dispatch(
        fetchReviews({
          page,
          limit,
          ...(status !== "all" && { status }),
        }),
      );
    }
  }, [dispatch, page, limit, status, viewMode, minRiskScore]);

  const handleApplyRiskFilter = (score: number) => {
    setMinRiskScore(score);
    setViewMode("flagged");
    setPage(1);
    setRiskModalOpen(false);
  };

  const handleClearRiskFilter = () => {
    setViewMode("all");
    setMinRiskScore(60);
    setPage(1);
  };

  const handleStatusChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleCreate = () => {
    setSelectedReview(null);
    setFormOpen(true);
  };

  const handleEdit = (review: Review) => {
    setSelectedReview(review);
    setDrawerOpen(false);
    setFormOpen(true);
  };

  const handleView = (review: Review) => {
    setSelectedReview(review);
    setDrawerOpen(true);
  };

  const handleApprove = async (id: string) => {
    try {
      await dispatch(approveReview(id)).unwrap();
    } catch {
      // Error is available in Redux.
    }
  };

  const handleReject = (id: string) => {
    setRejectId(id);
    setRejectOpen(true);
  };

  const handlePageChange = (_: ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };
  const handleLimitChange = (value: number) => {
    setLimit(value);
    setPage(1);
  };

  // Current page statistics
  const highRiskCount = reviews.filter(
    (review) => review.riskScore > 60,
  ).length;

  const pendingCount = reviews.filter(
    (review) => review.status === "pending",
  ).length;

  return (
    <Box sx={{ maxWidth: 1500, mx: "auto" }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: {
            xs: "stretch",
            sm: "center",
          },
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4">Reviews</Typography>

          <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
            Manage, monitor and moderate product reviews.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreate}
          sx={{
            alignSelf: {
              xs: "flex-start",
              sm: "auto",
            },
          }}
        >
          Add Review
        </Button>
      </Stack>

      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Total Reviews"
            value={pagination.total}
            icon={<RateReviewOutlined sx={{ color: "#4F46E5" }} />}
            color="#EEF2FF"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="High Risk (Current Page)"
            value={highRiskCount}
            icon={<WarningAmberOutlined sx={{ color: "#DC2626" }} />}
            color="#FEF2F2"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Pending (Current Page)"
            value={pendingCount}
            icon={<CheckCircleOutlined sx={{ color: "#D97706" }} />}
            color="#FFFBEB"
          />
        </Grid>
      </Grid>

      {/* Listing */}
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 1.5, sm: 2.5 },
          borderRadius: 2,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h6">All Reviews</Typography>

            <Typography variant="caption" color="text.secondary">
              {pagination.total} total records
            </Typography>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              alignItems: {
                xs: "stretch",
                sm: "center",
              },
            }}
          >
            {/* Status filter - always visible */}
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Status</InputLabel>

              <Select
                value={status}
                label="Status"
                onChange={(event) => handleStatusChange(event.target.value)}
              >
                <MenuItem value="all">All Reviews</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>

            {/* Risk score filter */}
            <Button
              variant={viewMode === "flagged" ? "contained" : "outlined"}
              color="error"
              startIcon={<WarningAmberOutlined />}
              onClick={() => setRiskModalOpen(true)}
            >
              {viewMode === "flagged"
                ? `Risk Score > ${minRiskScore}`
                : "Filter by Risk Score"}
            </Button>

            {/* Clear risk filter independently */}
            {viewMode === "flagged" && (
              <Button color="inherit" onClick={handleClearRiskFilter}>
                Clear Risk Filter
              </Button>
            )}
          </Stack>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <ReviewTable
          reviews={reviews}
          loading={loading}
          onView={handleView}
          onEdit={handleEdit}
          onApprove={handleApprove}
          onReject={handleReject}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            mt: 3,
            width: "100%",
          }}
        >
          {/* Left side: Rows per page and record count */}
          <Stack
            direction="row"
            spacing={1.5}
            sx={{
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Rows per page:
            </Typography>

            <FormControl size="small" sx={{ minWidth: 75 }}>
              <Select
                value={limit}
                onChange={(event) =>
                  handleLimitChange(Number(event.target.value))
                }
              >
                {[5, 10, 20].map((value) => (
                  <MenuItem key={value} value={value}>
                    {value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Typography variant="body2" color="text.secondary">
              {pagination.total === 0
                ? "0 records"
                : `${(page - 1) * limit + 1}–${Math.min(
                    page * limit,
                    pagination.total,
                  )} of ${pagination.total}`}
            </Typography>
          </Stack>

          {/* Right side: Pagination */}
          <Pagination
            count={pagination.totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            disabled={loading || pagination.totalPages === 0}
            size="small"
          />
        </Box>
      </Paper>

      {/* Create/Edit Modal */}
      <ReviewFormModal
        open={formOpen}
        review={selectedReview}
        onClose={() => setFormOpen(false)}
      />

      {/* Details Drawer */}
      <ReviewDetailsDrawer
        open={drawerOpen}
        review={selectedReview}
        onClose={() => setDrawerOpen(false)}
        onEdit={handleEdit}
      />

      {/* Reject Modal */}
      <RejectReviewModal
        open={rejectOpen}
        reviewId={rejectId}
        onClose={() => {
          setRejectOpen(false);
          setRejectId(null);
        }}
      />

      <RiskScoreFilterModal
        open={riskModalOpen}
        onClose={() => setRiskModalOpen(false)}
        onApply={handleApplyRiskFilter}
        initialScore={minRiskScore}
      />

      {/* Mutation Loading */}
      {mutationLoading && (
        <Box
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            zIndex: 1200,
          }}
        >
          <CircularProgress size={22} />
        </Box>
      )}
    </Box>
  );
};

export default ReviewsPage;
