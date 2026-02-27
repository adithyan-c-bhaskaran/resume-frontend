
import { Routes,Route } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Landingpage from './pages/Landingpage'
import Resume from './pages/Resume'
import Form from './pages/Form'
import History from './pages/History'
import Pnf from './pages/Pnf'


function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Landingpage/>}/>
      <Route path='resume-generator' element={<Resume/>}/>
      <Route path='form' element={<Form/>}/>
      <Route path='history' element={<History/>}/>
      <Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
