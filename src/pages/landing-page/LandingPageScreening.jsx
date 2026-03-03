import React, { useState, lazy, Suspense } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Box,
  Paper,
  Typography,
} from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
const BasicInfo = lazy(() => import("./tabs/BasicInfo"));
const HealthScreening = lazy(() => import("./tabs/HealthSCreening"));
const PlanSelection = lazy(() => import("./tabs/PlanSelection"));
const ReviewAndSubmit = lazy(() => import("./tabs/ReviewAndSubmit"));



const steps = [
  "Basic Information",
  "Health Screening",
  "Plan Selection",
  "Review & Submit",
];

const validationSchema = Yup.object({
  fullName: Yup.string().required(" Full name is required"),
  email: Yup.string().email("Invalid email"),

  age: Yup.number().required("Age required").min(18, "Must be at least 18"),
 conditions: Yup.array()
  .min(1, "Select at least one condition")
  .required("Required"),

diabetesControl: Yup.string().when("conditions", {
  is: (conditions) => conditions.includes("Diabetes"),
  then: (schema) => schema.required("Required"),
  otherwise: (schema) => schema.notRequired(),
}),

recentCardiacEvent: Yup.string().when("conditions", {
  is: (conditions) => conditions.includes("Heart Disease"),
  then: (schema) => schema.required("Required"),
  otherwise: (schema) => schema.notRequired(),
}),

  plan: Yup.string().required("Select a plan"),
});

export default function LandingPageScreening() {
  const [activeStep, setActiveStep] = useState(0);

  const initialValues = {
  fullName: "",
  age: "",
  country: "",
  email: "",
  conditions: [],
  diabetesControl: "",
  recentCardiacEvent: "",
  plan: "",
};

 const stepFields = [
  ["fullName", "age", "country", "email"],
 ["conditions", "diabetesControl", "recentCardiacEvent"],
  ["plan"],
];

 const handleNext = async (formik) => {
  const fieldsToValidate = stepFields[activeStep];

  await formik.validateForm();

  const stepErrors = fieldsToValidate.filter(
    (field) => formik.errors[field]
  );

  if (stepErrors.length === 0) {
    setActiveStep((prev) => prev + 1);
  } else {
    formik.setTouched(
      fieldsToValidate.reduce((acc, field) => {
        acc[field] = true;
        return acc;
      }, {})
    );
  }
};

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        console.log("Submitted:", values);
        alert("Form Submitted Successfully");
      }}
    >
      {(formik) => (
        <Paper
          elevation={3}
          sx={{
            width: "90%",
            maxWidth: 800,
            mx: "auto",
            mt: 6,          
            p: 4,           
            borderRadius: 3 
          }}
        >
          <Typography variant="h5" mb={3}>
            Health Insurance Onboarding
          </Typography>

          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))} 
          </Stepper>

         <Box mt={4}>
          <Suspense fallback={<Typography>Loading...</Typography>}>
          {activeStep === 0 && <BasicInfo formik={formik} />}
          {activeStep === 1 && <HealthScreening formik={formik} />}
          {activeStep === 2 && <PlanSelection formik={formik} />}
          {activeStep === 3 && <ReviewAndSubmit formik={formik} />}
          </Suspense>
          </Box>

          <Box mt={4} display="flex" justifyContent="space-between">
            <Button
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
            >
              Back
            </Button>

            {activeStep === steps.length - 1 ? (
              <Button variant="contained" onClick={formik.handleSubmit}>
                Submit
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => handleNext(formik)}
              >
                Next
              </Button>
            )}
          </Box>
        </Paper>
      )}
    </Formik>
  );
}