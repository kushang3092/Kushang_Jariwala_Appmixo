import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
} from "@mui/material";

import { Formik, Form } from "formik";
import * as Yup from "yup";

import { useAppDispatch, useAppSelector } from "../../../hooks/hooks";
import { rejectReview, fetchReviews } from "../slices/reviewThunks";

interface Props {
  open: boolean;
  reviewId: string | null;
  onClose: () => void;
}

const RejectReviewModal = ({
  open,
  reviewId,
  onClose,
}: Props) => {
  const dispatch = useAppDispatch();

  const { mutationLoading, pagination } =
    useAppSelector((state) => state.reviews);

  const handleSubmit = async (values: {
    moderatorReason: string;
  }) => {
    if (!reviewId) return;

    try {
      await dispatch(
        rejectReview({
          id: reviewId,
          moderatorReason: values.moderatorReason,
        })
      ).unwrap();

      await dispatch(
        fetchReviews({
          page: pagination.page,
          limit: pagination.limit,
        })
      ).unwrap();

      onClose();
    } catch {
      // Error remains available in Redux.
    }
  };

  return (
    <Dialog
      open={open}
      onClose={mutationLoading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        Reject Review
      </DialogTitle>

      <Formik
        enableReinitialize
        initialValues={{ moderatorReason: "" }}
        validationSchema={Yup.object({
          moderatorReason: Yup.string()
            .trim()
            .required("Rejection reason is required")
            .max(1000, "Maximum 1000 characters"),
        })}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
        }) => (
          <Form>
            <DialogContent>
              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Rejection Reason"
                name="moderatorReason"
                placeholder="Explain why this review is rejected..."
                value={values.moderatorReason}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(
                  touched.moderatorReason &&
                  errors.moderatorReason
                )}
                helperText={
                  touched.moderatorReason &&
                  errors.moderatorReason
                }
              />
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button
                color="inherit"
                onClick={onClose}
                disabled={mutationLoading}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                color="error"
                disabled={mutationLoading}
              >
                {mutationLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "Reject Review"
                )}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default RejectReviewModal;