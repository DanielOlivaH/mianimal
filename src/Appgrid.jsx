import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';

const Appgrid = () => {
  return (
    <Grid container spacing={2}>
      {/* Botón 1 */}
      <Grid item xs={12} sm={6} md={4}>
        <Button variant="contained" fullWidth>1</Button>
      </Grid>

      {/* Botón 2 */}
      <Grid item xs={12} sm={6} md={4}>
        <Button variant="contained" fullWidth>2</Button>
      </Grid>

      {/* Botón 3 */}
      <Grid item xs={12} sm={12} md={4}>
        <Button variant="contained" fullWidth>3</Button>
      </Grid>
    </Grid>
  );
}

export default Appgrid;
