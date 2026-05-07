import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

interface BasicTextFieldsProps {
  label: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function BasicTextFields({ label, onChange }: BasicTextFieldsProps) {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField 
        id="outlined-basic" 
        label={label} 
        variant="outlined"
        onChange={onChange}

       />
      {/* <TextField id="filled-basic" label="Filled" variant="filled" />
      <TextField id="standard-basic" label="Standard" variant="standard" /> */}
    </Box>
  );
}
