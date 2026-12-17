import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import bgImage from './bg.jpg';

function LoginSignup() {
  const id = React.useId();
  const [value, setValue] = React.useState('');

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          minHeight: '1vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          
        }}
      >
        <Paper
          elevation={22}
          component="form"
          sx={{
            p: 4,
            width: '80%',
            maxWidth: 420,
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
          }}
        >
          <h2 style={{ margin: 0, textAlign: 'center' }}>
           Muthayammal Engineering College Admission Registration
          </h2>

          <TextField
            required
            id="name"
            label="Name"
            variant="filled"
            fullWidth
          />
          <TextField
            required
            id="Email"
            label="Email"
            variant="filled"
            fullWidth
          />
          

          <TextField
            required
            id="roll-no"
            label="Roll No"
            variant="filled"
            fullWidth
          />

          <TextField
            required
            id="department"
            label="Department"
            variant="filled"
            fullWidth
          />

          <DatePicker
            label="DOB"
            slotProps={{
              textField: {
                variant: 'filled',
                fullWidth: true,
                required: true,
              },
            }}
          />
          <FormControl component="fieldset" required>
            <FormLabel component="legend" id={`${id}-label`}>
              Gender
            </FormLabel>
            <RadioGroup
              row
              aria-labelledby={`${id}-label`}
              name="gender"
              value={value}
              onChange={handleChange}
            >
              <FormControlLabel value="male" control={<Radio required />} label="Male" />
              <FormControlLabel value="female" control={<Radio required />} label="Female" />
            </RadioGroup>
          </FormControl>
          <TextField
            required
            id="Father Name"
            label="Father Name"
            variant="filled"
            fullWidth
          />
          <TextField
            required
            id="Mother Name"
            label="Mother Name"
            variant="filled"
            fullWidth
          />
          <TextField
            required
            id="Address"
            label="Address"
            variant="filled"
            fullWidth
          />
          
          <Button type="submit" variant="contained" size="large">
            Submit
          </Button>
        </Paper>
      </Box>
    </LocalizationProvider>
  );
}

export default LoginSignup;