import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { IoDocumentTextOutline } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';


const Header = () => {
  return (
  <Box sx={{ flexGrow: 1 }}>
      <AppBar sx={{backgroundColor: 'red'}} position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
         <IoDocumentTextOutline />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Resume Builderr
          </Typography>
         <Box>
          <stack direction={'row'} spacing={5} sx={{alignItems:'center'}}></stack>
<Button sx={{textDecoration:'none',color:'white'}} component={Link} to={'/downloads'} >All Downloads</Button>
<Button  sx={{textDecoration:'none',color:'white'}} component={Link} to={'/resumes'} >All Resumes</Button>

           <Tooltip title="An AI rBuilder suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly. The main goal of the AI Powered Resume Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can select templates, edit content, preview their resume, and download it in formats such as PDF." placement="bottom-start">
          <Button color='white'>About-US</Button>
        </Tooltip>
         </Box>
        </Toolbar>
      </AppBar>
    </Box>

    
  )
}

export default Header