import { Chip } from "@mui/material";

interface Props {
  score: number;
}

const RiskBadge = ({ score }: Props) => {
  const getRiskConfig = () => {
    if (score > 60) {
      return {
        label: "High Risk",
        color: "error" as const,
      };
    }

    if (score >= 31) {
      return {
        label: "Medium Risk",
        color: "warning" as const,
      };
    }

    return {
      label: "Low Risk",
      color: "success" as const,
    };
  };

  const config = getRiskConfig();

  return (
    <Chip
      label={`${config.label} · ${score}`}
      color={config.color}
      size="small"
      variant="outlined"
      sx={{
        fontWeight: 600,
        minWidth: 100,
      }}
    />
  );
};

export default RiskBadge;