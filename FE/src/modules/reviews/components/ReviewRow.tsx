import React from "react";

import {
  TableRow,
  TableCell,
  Typography,
  Rating,
  Stack,
  IconButton,
  Tooltip,
  Box,
} from "@mui/material";

import {
  VisibilityOutlined,
  EditOutlined,
  CheckCircleOutlined,
  CancelOutlined,
} from "@mui/icons-material";

import { Review } from "../types/review.types";

import RiskBadge from "./RiskBadge";
import StatusBadge from "./StatusBadge";

interface Props {
  review: Review;
  onView: (review: Review) => void;
  onEdit: (review: Review) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const ReviewRow = React.memo(({
  review,
  onView,
  onEdit,
  onApprove,
  onReject,
}: Props) => {
  const isHighRisk = review.riskScore > 60;
  const isPending = review.status === "pending";

  return (
    <TableRow
      hover
      sx={{
        backgroundColor: isHighRisk
          ? "rgba(220, 38, 38, 0.045)"
          : "transparent",

        "&:hover": {
          backgroundColor: isHighRisk
            ? "rgba(220, 38, 38, 0.08) !important"
            : undefined,
        },
      }}
    >
      <TableCell>
        <Typography fontWeight={600} fontSize={13}>
          {review.author}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {review.prodId}
        </Typography>
      </TableCell>

      <TableCell>
        <Stack spacing={0.5}>
          <Rating
            value={review.rating}
            readOnly
            size="small"
          />
          <Typography variant="caption" color="text.secondary">
            {review.rating}/5
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ minWidth: 200, maxWidth: 280 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: 1.6,
          }}
        >
          {review.description}
        </Typography>
      </TableCell>

      <TableCell>
        <RiskBadge score={review.riskScore} />
      </TableCell>

      <TableCell>
        <StatusBadge status={review.status} />
      </TableCell>

      <TableCell>
        <Stack direction="row" spacing={0.3}>
          <Tooltip title="View details">
            <IconButton
              size="small"
              onClick={() => onView(review)}
            >
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Edit review">
            <IconButton
              size="small"
              onClick={() => onEdit(review)}
            >
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>

          {isPending && (
            <>
              <Tooltip title="Approve">
                <IconButton
                  size="small"
                  color="success"
                  onClick={() => onApprove(review._id)}
                >
                  <CheckCircleOutlined fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Reject">
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => onReject(review._id)}
                >
                  <CancelOutlined fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Stack>
      </TableCell>
    </TableRow>
  );
});

ReviewRow.displayName = "ReviewRow";

export default ReviewRow;