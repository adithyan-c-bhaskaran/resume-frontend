

import React from 'react'
import { IoDocument } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FaDownload } from "react-icons/fa";
import { Button } from '@mui/material';

function Resume() {
  return (
    <div>
      <div className="row my-5 d-flex justify-content-evenly text-center">
        <h3 className='text-center my-5'>Create a job-winning Resume in minutes</h3>
        <div className="col-4 border shadow p-5 text-center">
          <IoDocument className='fs-1 my-3 text-primary' />
          <h4>Add your information</h4>
          <p>Add pre-written examples to each section</p>
          <h5>Step-1</h5>
        </div>
         <div className="col-4 border shadow p-5 text-center">
          <FaDownload className='fs-1 text-primary my-3' />
           <h4>Download your Resume</h4>
          <p>Download and start applying</p>
          <h5>Step-2</h5>
          
        </div>
      </div>
       <div className='d-flex justify-content-center my-2'>
         <Link to={'/form'}>
        <Button variant="contained" className='text-center my-5 d-flex justify-content-center'>Let's Start</Button>
        </Link>
       </div>
    </div>
  )
}

export default Resume
