import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './Header.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import Services from './Services.jsx'
import Portfolio from './Portfolio.jsx'
import Contact from './Contact.jsx'
import Notfound from './Notfound.jsx'
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


const themestyle = createTheme({
  palette: {
    mode: "light", // or "dark"
    primary: {
      main: "#1976d2",
    },
  },
});


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ThemeProvider theme={themestyle}>
      <Header />
       <div className="md:container md:mx-auto">
       <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/about" element={<About />} />
       <Route path="/services" element={<Services />} />
       <Route path="/portfolio" element={<Portfolio />} />
       <Route path="/contact" element={<Contact />} />
       <Route path="*" element={<Notfound />} />
       </Routes>
       </div>
       </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
