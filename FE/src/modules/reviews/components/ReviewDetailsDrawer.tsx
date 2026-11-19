import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Stack,
  Rating,
  Chip,
  Button,
} from "@mui/material";

import { Close, EditOutlined, CalendarToday } from "@mui/icons-material";

import type { Review } from "../types/review.types";

import RiskBadge from "./RiskBadge";
import StatusBadge from "./StatusBadge";

interface Props {
  open: boolean;
  review: Review | null;
  onClose: () => void;
  onEdit: (review: Review) => void;
}

const ReviewDetailsDrawer = ({ open, review, onClose, onEdit }: Props) => {
  if (!review) return null;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 440, lg: 800 },
            p: 3,
            boxSizing: "border-box",
          },
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Review Details
        </Typography>

        <IconButton onClick={onClose}>
          <Close />
        </IconButton>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={3}>
        {/* Product ID */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            PRODUCT ID
          </Typography>

          <Typography >{review.prodId}</Typography>
        </Box>

        {/* Author */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            AUTHOR
          </Typography>

          <Typography >{review.author}</Typography>
        </Box>

        {/* Rating */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            RATING
          </Typography>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Rating value={review.rating} readOnly />

            <Typography variant="body2">{review.rating}/5</Typography>
          </Stack>
        </Box>

        {/* Review Content */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            REVIEW CONTENT
          </Typography>

          <Typography sx={{ mt: 0.5, lineHeight: 1.8 }}>
            {review.description}
          </Typography>
        </Box>

        {/* Moderation Status */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            MODERATION STATUS
          </Typography>

          <Box sx={{ mt: 1 }}>
            <StatusBadge status={review.status} />
          </Box>
        </Box>

        {/* Risk Score */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            RISK SCORE
          </Typography>

          <Box sx={{ mt: 1 }}>
            <RiskBadge score={review.riskScore} />
          </Box>
        </Box>

        {/* Detected Flags */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
            DETECTED FLAGS ({review.flags.length})
          </Typography>

          <Stack
            direction="row"
            sx={{
              flexWrap: "wrap",
              gap: 1,
              mt: 1,
            }}
          >
            {review.flags.length ? (
              review.flags.map((flag) => (
                <Chip
                  key={flag}
                  label={flag}
                  color="warning"
                  variant="outlined"
                  size="small"
                />
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No suspicious patterns detected.
              </Typography>
            )}
          </Stack>
        </Box>

        {/* Moderator Reason */}
        {review.moderatorReason && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{fontWeight:600, fontSize:'14px'}}>
              MODERATOR REASON
            </Typography>

            <Typography sx={{ mt: 0.5 }}>{review.moderatorReason}</Typography>
          </Box>
        )}

        <Divider />

        {/* Created Date */}
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <CalendarToday fontSize="small" color="action" />

          <Typography variant="body2" color="text.secondary">
            {new Date(review.createdAt).toLocaleString()}
          </Typography>
        </Stack>
      </Stack>
    </Drawer>
  );
};

export default ReviewDetailsDrawer;
