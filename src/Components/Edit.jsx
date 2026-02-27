import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from 'react-icons/fa';
import { Button, TextField } from '@mui/material';
import { editResumeAPI, getAResumeApi } from '../services/allAPI';
import { useState } from 'react';
import { useEffect } from 'react';
import Swal from 'sweetalert2'




function Edit({ resumeId, setUpdateResume }) {
  console.log(resumeId);


  const [userInput, setUserInput] = useState({})
  const [userSkill, setUserSkill] = useState('')

  // getEditResumesDetails

  const getEditResumesDetails = async () => {
    try {
      const result = await getAResumeApi(resumeId)
      // console.log(result);
      setUserInput(result.data)

    } catch (err) {
      console.log(err);
    }
  }


  useEffect(() => {
    getEditResumesDetails()
  }, [])

  //addskill
  const addSkill = (userSkill) => {
    if (userSkill) {
      if (userInput.skills.includes(userSkill)) {
        alert("skill already exist")
      } else {
        setUserInput({ ...userInput, skills: [...userInput.skills, userSkill] })
      }
    }
  }

  //removeskill
  const removeSkill = (skill) => {
    setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != skill) })
  }

  // update cheyan ulla function
  const handleUpdateResume = async () => {
    try {
      const result = await editResumeAPI(userInput?.id, userInput)
      // console.log(result);
      setUpdateResume(result.data)
      handleClose()
      Swal.fire({
        title: "Resume Updated",
        icon: "success",
        draggable: true
      });

    } catch (err) {
      console.log(err);

    }
  }



  // modal style from mui
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight: "80vh",
    overflowY: "auto",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };

  // modal state from mui
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      {/* <Button onClick={handleOpen}><FaEdit/></Button> */}
      <button onClick={handleOpen} className='btn text-primary fs-2'><FaEdit /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal details */}
            <div>
              <h3>Personal Details</h3>
              <div className=' d-flex row p-3'>
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, name: e.target.value } })} id="standard-basic" label="Full Name" variant="standard" value={userInput?.personalDetails?.name} />
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, jobTitle: e.target.value } })} id="standard-basic" label="Job Title" variant="standard" value={userInput?.personalDetails?.jobTitle} />
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput?.personalDetails?.location} />
              </div>
            </div>

            {/* contact details */}
            <div>
              <h3>Contact Details</h3>
              <div className=' d-flex row p-3'>
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, email: e.target.value } })} id="standard-basic" label="Email" variant="standard" value={userInput?.personalDetails?.email} />
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, phone: e.target.value } })} id="standard-basic" label="Phone Number" variant="standard" value={userInput?.personalDetails?.phone} />
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, github: e.target.value } })} id="standard-basic" label="GitHub Profile Link" variant="standard" value={userInput?.personalDetails?.github} />
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, linkedin: e.target.value } })} id="standard-basic" label="LinkedIn Profile Link" variant="standard" value={userInput?.personalDetails?.linkedin} />
                <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, portfolio: e.target.value } })} id="standard-basic" label="Portfolio Link" variant="standard" value={userInput?.personalDetails?.portfolio} />
              </div>
            </div>

            {/* educational details */}
            <div>
              <h3>Educational Details</h3>
              <div className=' d-flex row p-3'>
                <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, course: e.target.value } })} id="standard-basic" label="Course Name" variant="standard" value={userInput?.educationalDetails?.course} />
                <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, college: e.target.value } })} id="standard-basic" label="College Name" variant="standard" value={userInput?.educationalDetails?.college} />
                <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, university: e.target.value } })} id="standard-basic" label="University" variant="standard" value={userInput?.educationalDetails?.university} />
                <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, year: e.target.value } })} id="standard-basic" label="Year of passout" variant="standard" value={userInput?.educationalDetails?.year} />
              </div>
            </div>

            {/*  experience*/}
            <div>
              <h3>proffesional Details</h3>
              <div className=' d-flex row p-3'>
                <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, job: e.target.value } })} id="standard-basic" label="Job or Internship" variant="standard" value={userInput?.Experience?.job} />
                <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, company: e.target.value } })} id="standard-basic" label="Company Name" variant="standard" value={userInput?.Experience?.company} />
                <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, jobLocation: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput?.Experience?.jonLocation} />
                <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, duration: e.target.value } })} id="standard-basic" label="Duration" variant="standard" value={userInput?.Experience?.duration} />
              </div>
            </div>

            {/* skills */}
            <h3>skills</h3>
            <div className=' d-flex justify-content-between align-items-center m-3'>
              <input onChange={e => setUserSkill(e.target.value)} value={userSkill} type="text" className=' form-control' placeholder='add Skill' />
              <Button className='me-3' variant='text' sx={{ maxWidth: '40px' }} onClick={() => addSkill(userSkill)} >Add</Button></div>

            {/* added skills */}

            <h5>Add Skill :</h5>
            <div className=' d-flex  justify-content-between'>
              {userInput?.skills?.map(skill => (<span className=' btn btn-primary d-flex align-items-center justify-content-center'>{skill}{''} <button className='btn text-light' onClick={() => removeSkill(skill)}>X</button></span>))}
            </div>

            {/* professional summary */}
            <div>
              <h3>Proffessional summary</h3>
              <div className=' d-flex row p-3 flex-wrap'>
                <TextField
                  onChange={e => setUserInput({ ...userInput, summary: e.target.value })}
                  id="standard-multiline-static"
                  label="Write a short summary of yourself"
                  multiline
                  rows={4}
                  defaultValue="Eg : I'm a passionate full-stack developer with hands-on experience in React,Node ..."
                  variant="standard"
                  value={userInput?.summary}
                />
              </div>
            </div>

          </Typography>
          <Button onClick={handleUpdateResume} className='me-3 border border-primary rounded-2' varient="text">Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit