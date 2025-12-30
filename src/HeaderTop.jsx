import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import Typography from '@mui/material/Typography';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import PowerSettingsNewRoundedIcon from '@mui/icons-material/PowerSettingsNewRounded';

function Item(props) {
  const { sx, ...other } = props;
  return (
    <Box
      sx={[
        (theme) => ({
          p: 1,
          m: 1,
          bgcolor: 'grey.100',
          color: 'grey.800',
          border: '1px solid',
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

export default function Headertop() {
  return (
    <div style={{ width: '100%' }}>
      <Box
        sx={{ display: 'flex', p: 1, bgcolor: 'background.paper', borderRadius: 1 }}
      >
        <Box sx={{ flexGrow: 1, display: 'flex',  flexDirection: 'row', gap: "8px", alignItems: 'center'
          }}>
            <Box
            sx={{
                width: 50,
                height: 50,
                backgroundColor: 'primary.dark',
                borderRadius: '50%', // Makes it a perfect circle
                '&:hover': {
                backgroundColor: 'primary.main',
                opacity: 0.9,
                },
            }}
            />
            <Box sx={{display: 'flex',  flexDirection: 'column', alignItems: 'start'}}>
            <Typography variant="h6" sx={{
    lineHeight: "24px",
  }}>
            7ahang
            </Typography> 
            <Typography variant="subtitle1" sx={{
    lineHeight: "24px",
  }}>
            7luyuhang@gmail.com
            </Typography>
            </Box>
        </Box>
        
        <Item sx={{borderRadius: '50%'}}><SettingsRoundedIcon /></Item>
        <Item sx={{borderRadius: '50%'}}><PowerSettingsNewRoundedIcon /></Item>
      </Box>
    </div>
  );
}
