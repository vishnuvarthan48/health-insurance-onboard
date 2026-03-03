import {
  Grid,
  Card,
  CardContent,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";

const PLANS = [
  { value: "monthly", label: "Monthly Plan" },
  { value: "quarterly", label: "Quarterly Plan" },
  { value: "annual", label: "Annual Plan" },
];

export default function PlanSelection({ formik }) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12,}}>
        <Typography variant="h6">
          Select a Subscription Plan
        </Typography>
      </Grid>

      <Grid size={{ xs: 12,}}>
        <RadioGroup
          value={formik.values.plan}
          onChange={(e) =>
            formik.setFieldValue("plan", e.target.value)
          }
        >
          {PLANS.map((plan) => (
            <Card
              key={plan.value}
              sx={{
                mb: 2,
                border:
                  formik.values.plan === plan.value
                    ? "2px solid #1976d2"
                    : "1px solid #ddd",
              }}
            >
              <CardContent>
                <FormControlLabel
                  value={plan.value}
                  control={<Radio />}
                  label={plan.label}
                />
              </CardContent>
            </Card>
          ))}
        </RadioGroup>

        {formik.touched.plan && formik.errors.plan && (
          <Typography color="error">
            {formik.errors.plan}
          </Typography>
        )}
      </Grid>
    </Grid>
  );
}