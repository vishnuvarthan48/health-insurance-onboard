import { TextField, Grid,  } from "@mui/material";

export default function BasicInfo({ formik }) {
  return (
    <Grid container spacing={2}>
      <Grid  size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Full Name"
          {...formik.getFieldProps("fullName")}
          error={
            formik.touched.fullName &&
            Boolean(formik.errors.fullName)
          }
          helperText={
            formik.touched.fullName &&
            formik.errors.fullName
          }
        />
      </Grid>

      <Grid  size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          type="number"
          label="Age"
          {...formik.getFieldProps("age")}
          error={
            formik.touched.age &&
            Boolean(formik.errors.age)
          }
          helperText={
            formik.touched.age &&
            formik.errors.age
          }
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Country of Residence"
          {...formik.getFieldProps("country")}
          error={
            formik.touched.country &&
            Boolean(formik.errors.country)
          }
          helperText={
            formik.touched.country &&
            formik.errors.country
          }
        >
          
        </TextField>
      </Grid>

      <Grid  size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Email"
          {...formik.getFieldProps("email")}
          error={
            formik.touched.email &&
            Boolean(formik.errors.email)
          }
          helperText={
            formik.touched.email &&
            formik.errors.email
          }
        />
      </Grid>
    </Grid>
  );
}