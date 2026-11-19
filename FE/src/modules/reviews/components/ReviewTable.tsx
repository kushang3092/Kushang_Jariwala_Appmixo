import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
  Box,
  Typography,
} from "@mui/material";

import { Review } from "../types/review.types";
import ReviewRow from "./ReviewRow";

interface Props {
  reviews: Review[];
  loading: boolean;
  onView: (review: Review) => void;
  onEdit: (review: Review) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const ReviewTable = ({
  reviews,
  loading,
  onView,
  onEdit,
  onApprove,
  onReject,
}: Props) => {
  return (
    <TableContainer
      component={Paper}
      variant="outlined"
      sx={{
        borderRadius: 2,
        overflowX: "auto",
      }}
    >
      <Table sx={{ minWidth: 900 }}>
        <TableHead>
          <TableRow>
            <TableCell>AUTHOR / PRODUCT</TableCell>
            <TableCell>RATING</TableCell>
            <TableCell>REVIEW</TableCell>
            <TableCell>RISK SCORE</TableCell>
            <TableCell>STATUS</TableCell>
            <TableCell>APPROVE / REJECT / ACTIONS</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index}>
                {Array.from({ length: 6 }).map((_, cell) => (
                  <TableCell key={cell}>
                    <Skeleton height={32} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : reviews.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>
                <Box py={6} textAlign="center">
                  <Typography fontWeight={600}>
                    No reviews found
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    Create a new review to get started.
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            reviews.map((review) => (
              <ReviewRow
                key={review._id}
                review={review}
                onView={onView}
                onEdit={onEdit}
                onApprove={onApprove}
                onReject={onReject}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ReviewTable;