import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';


function Item(props) {
  const { sx, ...other } = props;
  return (
    <Box
      sx={[
        (theme) => ({
          p: 1,
          m: 1,
          bgcolor: 'white.100',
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



function SoundappProps({ icon: Icon, systemheding, systeminfo }) {




  return (
    <>
        <Item>
                    <Box>
                        <Box sx={{
                          width: 50,
                          height: 50,
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          color:  '#fff',
                          backgroundColor: 'primary.dark',
                          borderRadius: '50%', // Makes it a perfect circle
                          '&:hover': {
                          backgroundColor: 'primary.main',
                          opacity: 0.9,
                          },
                      }}
                        
                      >
                      {Icon && <Icon />}
                          
                      </Box>
                    </Box>
                     <Typography variant="h6" gutterBottom sx={{textAlign: 'left', mb: -0, pt: 1}}>
                        {systemheding}
                      </Typography>
                      <Typography variant="body2" gutterBottom sx={{textAlign: 'left'}}>
                        {systeminfo}
                  </Typography>
                  </Item>
    </>
  )
}

export default SoundappProps