

import { 
  About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works, Resume, Awards, Footer, StarsCanvas, ScrollToTop 
} from './components';
import { BrowserRouter } from 'react-router-dom';


function App() {
  

  return (
   <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar/>
          <Hero/>
        </div>
        <About/>
        <Experience/>
        <Awards/>
        <Tech/>
        <Works/>
        <Resume/>
       
        <div className='relative z-0'>
          <Contact/>
          <StarsCanvas/>
        </div>
        <Footer/>
        <ScrollToTop />
      </div>
   </BrowserRouter>
  )
}

export default App
