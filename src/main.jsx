import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Student from './App.jsx'
import Counter from './Counter.jsx'
import Useeffect from './useeffect.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
     <Counter/>
     <Useeffect/>
{/* { <Student name="Umer" age={20} isStudent={true} /> */}
     {/* <Student name="Ali" age={22} isStudent={false} />
      <Student name="Usman" age={25} isStudent={true} />
       <Student name="Sultan" age={34} isStudent={false} />
        <Student name="Farooq" age={23} isStudent={true} /> }  */}
  </StrictMode>,
)
