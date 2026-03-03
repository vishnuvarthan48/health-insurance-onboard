import {
  Grid,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  RadioGroup,
  Radio,
  Alert,
  Box,
} from "@mui/material";

const CONDITIONS = [
  "Diabetes",
  "High Blood Pressure",
  "Sleep Apnea",
  "Heart Disease",
  "None of the above",
];

export default function HealthScreening({ formik }) {
  const { values, setFieldValue } = formik;

  const handleConditionChange = (condition) => {
    let updated = [...values.conditions];

    if (updated.includes(condition)) {
      updated = updated.filter((c) => c !== condition);
    } else {
      updated.push(condition);
    }

    if (condition === "None of the above") {
      updated = ["None of the above"];
    } else {
      updated = updated.filter((c) => c !== "None of the above");
    }

    setFieldValue("conditions", updated);
  };

  const isCombinationInvalid =
    ["Diabetes", "High Blood Pressure", "Sleep Apnea"].every((c) =>
      values.conditions.includes(c)
    );

  const isDiabetesInvalid =
    values.conditions.includes("Diabetes") &&
    values.diabetesControl === "No";

  const isHeartInvalid =
    values.conditions.includes("Heart Disease") &&
    values.recentCardiacEvent === "Yes";

  const isIneligible =
    isCombinationInvalid || isDiabetesInvalid || isHeartInvalid;

  return (
    <>
    <Box display={"flex"} justifyContent="center" mb={3}>
      {isIneligible && (
        <Alert severity="error" sx={{ maxWidth: 600 }}>
          Based on your health conditions, you are not eligible for our
          insurance plans. Please contact support for more details.
        </Alert>
      )}
    </Box>
    <Grid container spacing={2}>
      <Grid  xs={12}>
        <Typography variant="h6">
          Do you currently have any of the following conditions?
        </Typography>

        <FormGroup>
          {CONDITIONS.map((condition) => (
            <FormControlLabel
              key={condition}
              control={
                <Checkbox
                  checked={values.conditions.includes(condition)}
                  onChange={() =>
                    handleConditionChange(condition)
                  }
                />
              }
              label={condition}
            />
          ))}
        </FormGroup>
      </Grid>

      

     
    </Grid>
     <Grid  mt={2}>

      {values.conditions.includes("Diabetes") && (
        <Grid size={{ xs: 12,}}>
          <Typography>
            Is your diabetes currently under medical control?
          </Typography>
          <RadioGroup
            value={values.diabetesControl}
            onChange={(e) =>
              setFieldValue("diabetesControl", e.target.value)
            }
          >
            <FormControlLabel
              value="Yes"
              control={<Radio />}
              label="Yes"
            />
            <FormControlLabel
              value="No"
              control={<Radio />}
              label="No"
            />
          </RadioGroup>
        </Grid>
      )}

      {values.conditions.includes("Heart Disease") && (
        <Grid size={{ xs: 12,}}>
          <Typography>
            Have you had any cardiac events in the past 12 months?
          </Typography>
          <RadioGroup
            value={values.recentCardiacEvent}
            onChange={(e) =>
              setFieldValue("recentCardiacEvent", e.target.value)
            }
          >
            <FormControlLabel
              value="Yes"
              control={<Radio />}
              label="Yes"
            />
            <FormControlLabel
              value="No"
              control={<Radio />}
              label="No"
            />
          </RadioGroup>
        </Grid>
      )}
      </Grid>
      </>
    
  );
}