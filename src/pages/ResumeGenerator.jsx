
import React from 'react'
import { Box, Typography, Card } from '@mui/material'
import { IoDocumentTextOutline } from 'react-icons/io5'
import { BsFiletypePdf } from 'react-icons/bs'
import { Link } from 'react-router-dom'

const ResumeGenerator = () => {
  return (
    <Box sx={{
      minHeight: '85vh',
      backgroundColor: 'beige',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 3
    }}>

      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        sx={{ marginBottom: 5 }}
      >
        Create an ATS Friendly Resume in Minutes with AI
      </Typography>

      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        gap: 4,
        width: '100%'
      }}>

   
        <Card sx={{
          width: '40%',
          textAlign: 'center',
          padding: 3,
          backgroundColor: 'white'
        }}>

          <IoDocumentTextOutline
            style={{ fontSize: '35px', color: 'blue' }}
          />

          <Typography variant="h6" sx={{ marginTop: 2 }}>
            Add Your Details
          </Typography>

          <Typography variant="body2" sx={{ marginTop: 1 }}>
            Our AI will generate your Resume & Summary
          </Typography>

          <Typography variant="subtitle2" sx={{ marginTop: 2 }}>
            Step 1
          </Typography>

        </Card>

    
        <Card sx={{
          width: '40%',
          textAlign: 'center',
          padding: 3,
          backgroundColor: 'white'
        }}>

          <BsFiletypePdf
            style={{ fontSize: '35px', color: 'red' }}
          />

          <Typography variant="h6" sx={{ marginTop: 2 }}>
            Download your Resume
          </Typography>

          <Typography variant="body2" sx={{ marginTop: 1 }}>
            Download PDF and start applying
          </Typography>

          <Typography variant="subtitle2" sx={{ marginTop: 2 }}>
            Step 2
          </Typography>

        </Card>

      </Box>

      <Link id='link' to="/form" style={{
        backgroundColor: 'brown',
        color: 'white',
        padding: '10px 30px',
        textDecoration: 'none',
        borderRadius: '4px',
        marginTop: '30px'
      }}>
        LET'S START
      </Link>

    </Box>
  )
}

export default ResumeGenerator
