import React, { useState } from 'react';
import { Button, Box, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Stepper, Step, StepLabel } from '@mui/material';
import YouTubeIcon from '@mui/icons-material/YouTube';

const steps = [
  'Welcome',
  'Why Link?',
  'Permissions',
  'Link Account',
];

export default function AccountManager() {
  const [open, setOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setActiveStep(0);
  };

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      // open backend OAuth endpoint
      window.location.href = 'http://localhost:4000/auth/google';
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };
  const handleBack = () => setActiveStep((prev) => prev - 1);

  // Step content
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return <Typography>Welcome! Let’s get started linking your YouTube account.</Typography>;
      case 1:
        return <Typography>Linking lets you manage uploads, analytics, and more from your dashboard.</Typography>;
      case 2:
        return <Typography>We’ll request permission to access your YouTube account info and manage videos. You can unlink anytime.</Typography>;
      case 3:
        return <Typography>Ready? Click below to securely link your Google/YouTube account.</Typography>;
      default:
        return null;
    }
  };

  return (
    <section>
      <Typography variant="h5" component="h2" gutterBottom>Accounts</Typography>
      <Typography variant="body1" gutterBottom>
        Link unlimited YouTube accounts using Google OAuth.
      </Typography>
      <Box my={2}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<YouTubeIcon />}
          sx={{
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: 18,
            px: 3,
            py: 1.5,
            boxShadow: 2,
            background: 'linear-gradient(90deg, #c4302b 60%, #ff0000 100%)',
            '&:hover': { background: 'linear-gradient(90deg, #b71c1c 60%, #d32f2f 100%)' },
          }}
          onClick={handleOpen}
        >
          Link YouTube Account
        </Button>
      </Box>
      <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
        <DialogTitle>Link Your YouTube Account</DialogTitle>
        <DialogContent>
          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 2 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          {getStepContent(activeStep)}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
          <Button variant="contained" color="primary" onClick={handleNext}>
            {activeStep === steps.length - 1 ? 'Link Account' : 'Next'}
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
