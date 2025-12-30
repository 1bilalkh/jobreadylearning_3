import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Headertop from './HeaderTop';
import Soundappfooter from './Soundappfooter';
import BluetoothIcon from '@mui/icons-material/Bluetooth';
import WifiIcon from '@mui/icons-material/Wifi';
import AirplayIcon from '@mui/icons-material/Airplay';
import Brightness6Icon from '@mui/icons-material/Brightness6';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CustomizedProgressBars from "./AudiosProgressBar";
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import HeadsetIcon from '@mui/icons-material/Headset';


import SoundappProps from './SoundappProps';

const SoundAppcontainer = styled(Paper)(({ theme }) => ({
  border: '1px solid #858181ff',
  ...theme.typography.body2,
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  
}));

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
      const bordernone = {
        border: "none",
        };
          const widthfull = {
          width: "100%",
          };





export default function SoundGrid() {
  return (
    <Box>
      <Grid container maxWidth="sm" spacing={2} sx={{  mt: 2  }}>
        <Grid size={12}>
          <SoundAppcontainer>
                <Headertop />
                 <Grid size={12}>
                    <Item>
                         <div>
                          <Stack
                            direction="row"
                            divider={<Divider orientation="vertical" flexItem />}
                            spacing={2}
                          >
                            <Item sx={bordernone}><NotificationsIcon /></Item>
                            <Item sx={bordernone} sx={ widthfull }><CustomizedProgressBars /></Item>
                            <Item sx={bordernone}>72%</Item>
                           <Item sx={bordernone}><HeadsetIcon /></Item>
                          </Stack>
                        </div>
                    </Item>
                </Grid>
                <Grid container alignItems="stretch">
                <Grid size={4}>
                    
                    <SoundappProps icon={WifiIcon} systemheding="Home" systeminfo="Off" /> 
                </Grid>
                <Grid size={4}  sx={{height: "100%"}}>
                  <SoundappProps icon={BluetoothIcon} systemheding="HeadPhone" systeminfo="On" />
                </Grid>
                <Grid size={4} sx={{height: "100%"}}>
                 <SoundappProps icon={AirplayIcon} systemheding="AppleTV" systeminfo="Bedroom - Playing Now" />
                </Grid>
                <Grid size={4} sx={{height: "100%"}}>
                  <SoundappProps icon={Brightness6Icon} systemheding="Style" systeminfo="Light Mode" />
                </Grid>
                <Grid size={4}>
                  <SoundappProps icon={NotificationsIcon} systemheding="Notification" systeminfo="Off until 10:30pm" />
                </Grid>
                <Grid size={4} sx={{height: "100%"}}>
                  <Item sx={{height: "100%"}}>Edit</Item>
                </Grid>
              </Grid>
              <Soundappfooter />
          </SoundAppcontainer>
        </Grid>
      </Grid>
    </Box>
  );
}
