import { Chip } from "@mui/material";
import { ReviewStatus } from "../types/review.types";

interface Props {
  status: ReviewStatus;
}

const StatusBadge = ({ status }: Props) => {
  const config = {
    pending: {
      label: "Pending",
      color: "warning" as const,
    },
    approved: {
      label: "Approved",
      color: "success" as const,
    },
    rejected: {
      label: "Rejected",
      color: "error" as const,
    },
  };

  return (
    <Chip
      label={config[status].label}
      color={config[status].color}
      size="small"
      sx={{ fontWeight: 600 }}
    />
  );
};

export default StatusBadge;