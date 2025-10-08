import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useState } from 'react';

function App() {

  const [principle, setPrinciple] = useState(0)
  const [rate, setRate] = useState(0)
  const [year, setYear] = useState(0)
  const [interest, setInterest] = useState(0)

  const [invalidprinciple, setInvalidprinciple] = useState(false)
  const [invalidrate, setInvalidrate] = useState(false)
  const [invalidyear, setInvalidyear] = useState(false)


  const validateInputs = (inputTag) => {
    // console.log(typeof inputTag);
    const { name, value } = inputTag
    console.log(name, value);
    console.log(value.match(/^[0-9]*.?[0-9]+$/));
    console.log(!!value.match(/^\d*.?\d+$/));
    if (name == "principle") {
      setPrinciple(value)
      if (!!value.match(/^\d*.?\d+$/)) {
      } else {
        setInvalidprinciple(true)
      }
    } else if (name == "rate") {
      if (!!value.match(/^\d*.?\d+$/)) {
        setRate(value)
        setInvalidrate(false)
      } else {
        setInvalidrate(true)
      }
    } else if (name == "year") {
      if (!!value.match(/^\d*.?\d+$/)) {
        setYear(value)
        setInvalidyear(false)
      } else {
        setInvalidyear(true)
      }
    }



  };

  const handleCalculate=()=>{
    console.log("Inside calculate");
    if(principle && rate && year){
      setInterest(principle*rate*year/100)
    }else{
      alert("please fill the form")
    }
    
  }

  const handleReset =()=>{
    setInterest(0)
    setRate(0)
    setYear(0)
    setPrinciple(0)
    setInvalidprinciple(false)
    setInterest(false)
    setInvalidyear(false)
  }

  return (
    <>
      <div>
        <div style={{ width: '100%', minHeight: '100vh' }} className="d-flex justify-content-center align-items-center bg-dark">
          <div style={{ width: '600px' }} className="bg-light rounded p-5">
            <h3>Simple Interest Calculator</h3>
            <p>Calculate your simple interest Easily</p>
            <div className="bg-info p-3 text-light text-center rounded">
              <h1> 1500</h1>
              <p className="fw-bolder">Total Simple Interest</p>
            </div>
            <form className='mt-5'>
              {/* principle */}
              <div className='mb-3'>
                <TextField 
                  value={principle || ""}
                  onChange={(e) => validateInputs(e.target)}
                  name="principle"
                  className='w-100'
                  id="outlined-principle"
                  label="Principle Amount"
                  variant="outlined" />
              </div>

              {/* invalid Principle */}
              {invalidprinciple && <div className='mb-3 text-danger fw-bolder'>
                Invalid principle amount
              </div>}

              {/* Rate */}
              <div className='mb-3'>
                <TextField
                  value={rate || ""}
                  onChange={(e) => validateInputs(e.target)}
                  name="rate"
                  className='w-100'
                  id="outlined-rate"
                  label="rate"
                  variant="outlined" />
              </div>

              {/* invalid rate of interest */}
              {invalidrate && <div className='mb-3 text-danger fw-bolder'>
                Invalid Rate of Interest
              </div>}

              {/* Year */}
              <div className='mb-3'>
                <TextField
                  value={year || ""}
                  onChange={(e) => validateInputs(e.target)}
                  name="year"
                  className='w-100'
                  id="outlined-year"
                  label="year"
                  variant="outlined" />
              </div>

              {/* invalid year */}
              {invalidyear && <div className='mb-3 text-danger fw-bolder'>
                Invalid Year
              </div>}

              <Stack direction="row" spacing={2}>
                <Button
                onClick={handleCalculate}
                disabled={invalidprinciple || invalidrate || invalidyear}
                  style={{ width: '50%', height: '70px' }}
                  className='bg-success' variant="contained">
                  Calculate
                </Button>
                <Button
                  onClick={handleReset}
                  style={{ width: '50%', height: '70px' }}
                  className='border border-danger text-danger'
                  variant="outlined">
                  RESET
                </Button>
              </Stack>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
