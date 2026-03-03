import { Grid, Typography, Divider, Alert } from "@mui/material";

export default function ReviewAndSubmit({ formik }) {
  const { values, status } = formik;

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12,}}>
        <Typography variant="h6">Review Your Details</Typography>
        <Divider sx={{ my: 2 }} />
      </Grid>

      <Grid size={{ xs: 12,}}>
        <Typography><strong>Name:</strong> {values.fullName}</Typography>
        <Typography><strong>Email:</strong> {values.email}</Typography>
        <Typography><strong>Age:</strong> {values.age}</Typography>
        <Typography><strong>Country:</strong> {values.country}</Typography>
      </Grid>

      <Grid size={{ xs: 12,}}>
        <Divider sx={{ my: 2 }} />
        <Typography><strong>Conditions:</strong> {values.conditions.join(", ")}</Typography>
        {values.diabetesControl && (
          <Typography><strong>Diabetes Control:</strong> {values.diabetesControl}</Typography>
        )}
        {values.recentCardiacEvent && (
          <Typography><strong>Recent Cardiac Event:</strong> {values.recentCardiacEvent}</Typography>
        )}
      </Grid>

      <Grid size={{ xs: 12,}}>
        <Divider sx={{ my: 2 }} />
        <Typography><strong>Selected Plan:</strong> {values.plan}</Typography>
      </Grid>

      {status?.error && (
        <Grid size={{ xs: 12,}}>
          <Alert severity="error">{status.error}</Alert>
        </Grid>
      )}
    </Grid>
  );
}