import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
} from "@mui/material";

import { Formik, Form } from "formik";
import * as Yup from "yup";

interface Props {
  open: boolean;
  onClose: () => void;
  onApply: (score: number) => void;
  initialScore?: number;
}

const validationSchema = Yup.object({
  score: Yup.number()
    .typeError("Enter a valid score")
    .required("Risk score is required")
    .integer("Enter a whole number")
    .min(0, "Minimum score is 0")
    .max(100, "Maximum score is 100"),
});

const RiskScoreFilterModal = ({
  open,
  onClose,
  onApply,
  initialScore = 60,
}: Props) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: 700 }}>Filter by Risk Score</DialogTitle>

      <Formik
        enableReinitialize
        initialValues={{
          score: initialScore,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          onApply(Number(values.score));
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => (
          <Form>
            <DialogContent>
              <Stack spacing={2}>
                <Typography variant="body2" color="text.secondary">
                  Enter a minimum risk score. Reviews with a score greater than
                  this value will be displayed.
                </Typography>

                <TextField
                  fullWidth
                  type="number"
                  label="Minimum Risk Score"
                  name="score"
                  value={values.score}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={Boolean(touched.score && errors.score)}
                  helperText={
                    touched.score && errors.score
                      ? errors.score
                      : "Allowed range: 0–100"
                  }
                  slotProps={{
                    htmlInput: {
                      min: 0,
                      max: 100,
                      step: 1,
                    },
                  }}
                />
              </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button color="inherit" onClick={onClose}>
                Cancel
              </Button>

              <Button type="submit" variant="contained">
                Apply Filter
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default RiskScoreFilterModal;
