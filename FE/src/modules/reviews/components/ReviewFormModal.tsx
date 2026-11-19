import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
  CircularProgress,
} from "@mui/material";

import { Formik, Form } from "formik";
import * as Yup from "yup";

import { useAppDispatch, useAppSelector } from "../../../hooks/hooks";

import {
  createReview,
  updateReview,
  fetchReviews,
} from "../slices/reviewThunks";

import { Review } from "../types/review.types";

interface Props {
  open: boolean;
  onClose: () => void;
  review?: Review | null;
}

const ReviewFormModal = ({
  open,
  onClose,
  review,
}: Props) => {
 const dispatch = useAppDispatch();

  const { mutationLoading, pagination } =
    useAppSelector((state) => state.reviews);

  const isEdit = Boolean(review);

  const validationSchema = Yup.object({
    prodId: isEdit
      ? Yup.string()
      : Yup.string().required("Product ID is required"),

    author: isEdit
      ? Yup.string()
      : Yup.string().required("Author is required"),

    rating: Yup.number()
      .required("Rating is required")
      .min(1, "Minimum rating is 1")
      .max(5, "Maximum rating is 5"),

    text: Yup.string()
      .trim()
      .required("Review text is required")
      .max(5000, "Maximum 5000 characters"),
  });

  const initialValues = {
    prodId: review?.prodId || "",
    author: review?.author || "",
    rating: review?.rating || 5,
    text: review?.description || "",
  };

  const handleSubmit = async (values: typeof initialValues) => {
    try {
      if (review) {
        await dispatch(
          updateReview({
            id: review._id,
            payload: {
              text: values.text,
              rating: values.rating,
            },
          })
        ).unwrap();
      } else {
        await dispatch(
          createReview(values)
        ).unwrap();
      }

      // Re-fetch to keep pagination and ordering accurate.
      await dispatch(
        fetchReviews({
          page: review ? pagination.page : 1,
          limit: pagination.limit,
        })
      ).unwrap();

      onClose();
    } catch {
      // Redux holds the error.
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
        {isEdit ? "Edit Review" : "Create New Review"}
      </DialogTitle>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        // validationContext={{ isEdit }}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          setFieldValue,
        }) => (
          <Form>
            <DialogContent>
              <Stack spacing={2.5} sx={{ pt: 1 }}>
                {!isEdit && (
                  <>
                    <TextField
                      fullWidth
                      label="Product ID"
                      name="prodId"
                      value={values.prodId}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={Boolean(touched.prodId && errors.prodId)}
                      helperText={touched.prodId && errors.prodId}
                    />

                    <TextField
                      fullWidth
                      label="Author"
                      name="author"
                      value={values.author}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={Boolean(touched.author && errors.author)}
                      helperText={touched.author && errors.author}
                    />
                  </>
                )}

                <TextField
                  select
                  fullWidth
                  label="Rating out of 5"
                  name="rating"
                  value={values.rating}
                  onChange={handleChange}
                  error={Boolean(touched.rating && errors.rating)}
                  helperText={touched.rating && errors.rating}
                >
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <MenuItem key={rating} value={rating}>
                      {rating}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  fullWidth
                  multiline
                  minRows={4}
                  maxRows={8}
                  label="Review Text"
                  name="text"
                  placeholder="Write your product review..."
                  value={values.text}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={Boolean(touched.text && errors.text)}
                  helperText={
                    touched.text && errors.text
                      ? errors.text
                      : `${values.text.length}/5000 characters`
                  }
                />
              </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button
                onClick={onClose}
                color="inherit"
                disabled={mutationLoading}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                disabled={mutationLoading}
              >
                {mutationLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : isEdit ? (
                  "Save Changes"
                ) : (
                  "Add Review"
                )}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default ReviewFormModal;