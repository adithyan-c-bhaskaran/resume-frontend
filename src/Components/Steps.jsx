import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { Stack } from '@mui/material';
import { addResumeAPI } from '../services/allAPI';
import Swal from 'sweetalert2'



function Steps({ userInput, setUserInput, setFinish, setResumeId }) {

  console.log(userInput);

  // useref
  const userskillsRef = React.useRef()

  // stepper step
  const steps = ['Basic Information', 'Contact Details', 'Educational Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

  // skill array
  const suggesstionSkills = ["Reaact", "Angular", "UI/UX", "Node", "Express", "Mongo DB"]

  // stste
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };


  // handle reset
  const handleReset = () => {
    setActiveStep(0);
  };

  // add skill
  const addskill = (inputSkill) => {
    if (inputSkill) {
      if (userInput.skills.includes(inputSkill)) {
        alert("skill already added")
      } else {
        setUserInput({ ...userInput, skills: [...userInput.skills, inputSkill] })
      }
    }
  }

  // remove skill
  const removeSkill = (skill) => {
    setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != skill) })

  }


  // render Step Content  (nane type akkiye)
  const renderStepContent = (step) => {
    switch (step) {

      case 0: return (
        <div>
          <h3>Personal Details</h3>
          <div className=' d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, name: e.target.value } })} id="standard-basic" label="Full Name" variant="standard" value={userInput.personalDetails.name} />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, jobTitle: e.target.value } })} id="standard-basic" label="Job Title" variant="standard" value={userInput.personalDetails.jobTitle} />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.personalDetails.location} />
          </div>
        </div>
      )

      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className=' d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, email: e.target.value } })} id="standard-basic" label="Email" variant="standard" value={userInput.personalDetails.email} />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, phone: e.target.value } })} id="standard-basic" label="Phone Number" variant="standard" value={userInput.personalDetails.phone} />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, github: e.target.value } })} id="standard-basic" label="GitHub Profile Link" variant="standard" value={userInput.personalDetails.github} />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, linkedin: e.target.value } })} id="standard-basic" label="LinkedIn Profile Link" variant="standard" value={userInput.personalDetails.linkedin} />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, portfolio: e.target.value } })} id="standard-basic" label="Portfolio Link" variant="standard" value={userInput.personalDetails.portfolio} />
          </div>
        </div>
      )

      case 2: return (
        <div>
          <h3>Educational Details</h3>
          <div className=' d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, course: e.target.value } })} id="standard-basic" label="Course Name" variant="standard" value={userInput.educationalDetails.course} />
            <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, college: e.target.value } })} id="standard-basic" label="College Name" variant="standard" value={userInput.educationalDetails.college} />
            <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, university: e.target.value } })} id="standard-basic" label="University" variant="standard" value={userInput.educationalDetails.university} />
            <TextField onChange={e => setUserInput({ ...userInput, educationalDetails: { ...userInput.educationalDetails, year: e.target.value } })} id="standard-basic" label="Year of passout" variant="standard" value={userInput.educationalDetails.year} />
          </div>
        </div>
      )

      case 3: return (
        <div>
          <h3>proffesional Details</h3>
          <div className=' d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, job: e.target.value } })} id="standard-basic" label="Job or Internship" variant="standard" value={userInput.Experience.job} />
            <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, company: e.target.value } })} id="standard-basic" label="Company Name" variant="standard" value={userInput.Experience.company} />
            <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, jobLocation: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.Experience.jobLocation} />
            <TextField onChange={e => setUserInput({ ...userInput, Experience: { ...userInput.Experience, duration: e.target.value } })} id="standard-basic" label="Duration" variant="standard" value={userInput.Experience.duration} />
          </div>
        </div>
      )

      case 4: return (
        <div>
          <h3>skills</h3>
          <Box>
            <Stack spacing={2}>
              <input ref={userskillsRef} type="text" className=' form-control' placeholder='add Skill' />
              <Button onClick={() => addskill(userskillsRef.current.value)} className=' border border-primary rounded mb-4' variant='text' sx={{ maxWidth: '40px' }} >Add</Button>
            </Stack>

            <div>
              <h5>Suggestion :</h5>
              <div className=' d-flex m-2 flex-wrap justify-content-between mt-4 mb-4'>
                {suggesstionSkills.map(userSkill => (
                  <Button onClick={() => addskill(userSkill)} className='me-3' variant='outlined' >{userSkill}</Button>))}
              </div>
            </div>

            <div>
              <h5>Add Skill :</h5>
              <div className=' d-flex flex-wrap gap-2 mt-3 mb-2'>
                {userInput.skills.length > 0 ? userInput.skills.map((skill => (<span className=' btn btn-primary d-flex align-items-center justify-content-center'>{skill} <button className='btn text-light' onClick={() => removeSkill(skill)}>X</button></span>))) : <p>nothing to display</p>}
              </div>
            </div>
          </Box>
        </div>
      )

      case 5: return (
        <div>
          <h3>Proffessional summary</h3>
          <div className=' d-flex row p-3 flex-wrap'>
            <TextField
              onChange={e => setUserInput({ ...userInput, summary: e.target.value })}
              value={userInput.summary}
              id="standard-multiline-static"
              label="Write a short summary of yourself"
              multiline
              rows={4}
              defaultValue=" I'm a passionate full-stack developer with hands-on experience in React,Node ..."
              variant="standard"
            />
          </div>
        </div>
      )
    }
  }


  // add resume (click finsh)
  const handleAddResume = async () => {
    const { name, jobTitle, location } = userInput.personalDetails

    if (name && jobTitle && location) {
      // alert("proceed to api calling")
      try {
        const result = await addResumeAPI(userInput)
        console.log(result);
        Swal.fire({
          title: "Resume Created",
          icon: "success",
          draggable: true
        });
        setFinish(true)
        setResumeId(result.data.id)

      } catch (err) {
        console.log(err);
        Swal.fire({
          title: "cant't complete the action",
          icon: "error",
          draggable: true
        });

      }


    } else {
      alert("please fill missing fileds")
    }
  }


  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box>
              {renderStepContent(activeStep)}
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}

              {activeStep === steps.length - 1 ? <Button onClick={handleAddResume}>Finish</Button> : <Button onClick={handleNext}>Next</Button>}

            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  )
}

export default Steps
