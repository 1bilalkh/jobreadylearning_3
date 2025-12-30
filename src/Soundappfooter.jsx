import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import Typography from '@mui/material/Typography';

function Item(props) {
  const { sx, ...other } = props;
  return (
    <Box
      sx={[
        (theme) => ({
          m: 1,
          bgcolor: 'none',
          color: 'grey.800',
          border: 'none',
          borderColor: 'grey.300',
          borderRadius: 2,
          fontSize: '0.875rem',
          fontWeight: '700',
          ...theme.applyStyles('dark', {
            bgcolor: '#101010',
            color: 'grey.300',
            borderColor: 'grey.800',
          }),
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    />
  );
}

Item.propTypes = {
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.func, PropTypes.object, PropTypes.bool]),
    ),
    PropTypes.func,
    PropTypes.object,
  ]),
};

function Soundappfooter() {
  return (
    <>
         <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          m: 1,
          bgcolor: 'background.paper',
          borderRadius: 1,
        }}
      >
        <Item><Typography variant="button" gutterBottom sx={{ display: 'block' }}>
        Mon,22 June
      </Typography></Item>
        <Item><Typography variant="button" gutterBottom sx={{ display: 'block' }}>
        Charging . 100%
      </Typography></Item>
      </Box>
    </>
  )
}

export default Soundappfooter