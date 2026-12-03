
import React from 'react'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'

const Preview = ({ resumeData }) => {

  return (

    <Box>

      <Paper elevation={2} sx={{ p: 3 }}>

        <Typography sx={{ m: 1 }} variant="h5">
          {resumeData?.fullName}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.contactNumber}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.email}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.linkedinLink}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.githubLink}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.location}
        </Typography>

        <Divider />

        <Typography sx={{ m: 1 }} variant="h5">
          Professional Summary
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.summary}
        </Typography>

        <Divider />

        <Typography sx={{ m: 1 }} variant="h5">
          Technical Skills
        </Typography>

        {resumeData?.skills?.map((eachSkill, index) => (
          <Button key={index}>
            {eachSkill}
          </Button>
        ))}

        <Divider />

        <Typography sx={{ m: 1 }} variant="h5">
          Education
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.degree}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.university}
        </Typography>

        <Typography sx={{ m: 1 }}>
          {resumeData?.year}
        </Typography>

      </Paper>

    </Box>

  )
}

export default Preview
