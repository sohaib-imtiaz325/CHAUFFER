import React from 'react'
import ContactUs from './Components/ContactUs/ContactUs'
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <ContactUs />
      </div>
    </BrowserRouter>
  )
}

export default App