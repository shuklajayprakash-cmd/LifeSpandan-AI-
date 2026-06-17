 import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Dashboard from "./Pages/Dashboard";
import AIAnalysis from "./Pages/AIAnalysis";
import Emergency from "./Pages/Emergency";
import NearbyHelp from "./Pages/NearbyHelp";
import MedicalProfile from "./Pages/MedicalProfile";
import Family from "./Pages/Family";



function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route 
          path="/AIAnalysis" 
          element={<AIAnalysis />} 
        />

        <Route 
          path="/Emergency" 
          element={<Emergency />} 
        />

        <Route 
          path="/Help" 
          element={<NearbyHelp />} 
        />

      </Routes>


    </BrowserRouter>

  )

}


export default App;