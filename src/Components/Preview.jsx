
import { Box, Button } from '@mui/material'
import React, { useState } from 'react'
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { data, Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { FaFileDownload, FaHistory } from "react-icons/fa";
import Edit from './Edit'
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { addDownloadHistoryAPI } from '../services/allAPI';

function Preview({userInput,finish,resumeId,setUserInput}) {
  console.log(resumeId);
  
const [downloadStatus,setDownloadStatus]=useState(false)

  // console.log(userInput);
 
  // download resume
  const downloadCV=async()=>{
    // to get screenshoot
    const input=document.getElementById('result')
    const canvas=await html2canvas(input,{scale:2})
    const imgUrl=canvas.toDataURL("image/png")
    
    // to create pdf
    const pdf= new jsPDF
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeight=pdf.internal.pageSize.getHeight()
    pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)
    pdf.save("resume.pdf")

    // get date
    const localTimeAndDate=new Date()
    const timeStamp=`${localTimeAndDate.toLocaleDateString()},${localTimeAndDate.toLocaleTimeString()}`

    // proceed to api call and download history
    try{
      const result = await addDownloadHistoryAPI({...userInput,imgUrl,timeStamp})
      console.log(result);
      setDownloadStatus(true)

    }catch(err){
console.log(err);

    }
  }
  

  return (
    <div>
      {userInput.personalDetails.name!="" &&<div className="flex-column" style={{ marginBottom: "100px", marginLeft: "100px" }}>

        {finish&& <div className=' d-flex justify-content-end align-items-center'>
          {/* download button */}
          <button onClick={downloadCV} className='btn fs-3 text-primary'><FaFileDownload /></button>

          {/* edit */}
          <div><Edit resumeId={resumeId} setUpdateResume={setUserInput} /></div>

          {/* history */}
          {downloadStatus&&<Link to={"/history"} className='btn fs-3 text-primary'><FaHistory /></Link>}
          
          {/* back button */}
          <Link to={"/history"} className='btn  text-primary'>Back</Link>

        </div>}

        <Box>
          <Paper elevation={5} id="result">

            <Typography variant="h1" component="h2" align='center'>
              <h2>Name : {userInput.personalDetails.name}</h2>
            </Typography>

            <Typography variant="subtitle1" color='#00b0ff' align='center'>
              <p>job title : {userInput.personalDetails.jobTitle}</p>
            </Typography>

            <Typography variant="body2" align='center'>
              {userInput.personalDetails.location}  |  {userInput.personalDetails.email}  |  {userInput.personalDetails.phone}
            </Typography>

            <Typography variant="body2" align='center' mb={4}>
              <Link href="{userInput.personalDetails.github}" target="_blank">GitHub</Link>
              <Link href="{userInput.personalDetails.linkedin}" target="_blank">LinkedIn</Link>
              <Link href="{userInput.personalDetails.portfolio}" target="_blank">Portfolio</Link>
            </Typography>

            <Divider>Summary</Divider>
            <div className='container-fluid d-flex'>
              <p> {userInput.summary}</p>

            </div>
            <Divider>Education</Divider>
            <Typography variant="h5" align='center'>
              <h5>  {userInput.educationalDetails.course}</h5>
              <p><span> {userInput.educationalDetails.college}</span> | <span> {userInput.educationalDetails.university}</span> | <span> {userInput.educationalDetails.year}</span></p>
            </Typography>

            <Divider>Professional Experience</Divider>
            <Typography variant="h5" align='center'>
              <h5>{userInput.Experience.job}</h5>
              <p><span>{userInput.Experience.company}</span> | <span>{userInput.Experience.jobLocation}</span> | <span>{userInput.Experience.duration}</span></p>
            </Typography>

            <Divider>skills</Divider>
            <Stack spacing={2} direction="row" sx={{ flexWrap: 'wrap', gap: '10px', padding: '10px' }}>
              {userInput.skills.map(skill=><Button variant='contained'>{skill}</Button>)}
            </Stack>

          </Paper>
        </Box>
      </div>}

    </div>
  )
}

export default Preview