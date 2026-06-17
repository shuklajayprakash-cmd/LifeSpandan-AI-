 import { useState } from "react";
import { Link } from "react-router-dom";


function Dashboard(){

const [emergency,setEmergency] = useState(false);


return (

<div className="app">


<nav>

<h2>🩺 LifeSpandan AI</h2>

<div>

<Link to="/ai-analysis">
<button>
AI Analysis
</button>
</Link>


<Link to="/emergency">
<button>
Emergency
</button>
</Link>


<Link to="/help">
<button>
Nearby Help
</button>
</Link>


</div>

</nav>



<section className="hero">


<h1>
AI Emergency Healthcare Network
</h1>


<p>
Smart health monitoring and instant emergency response system
</p>



<button
className="sos"
onClick={()=>setEmergency(true)}
>

🚨 SOS Emergency

</button>



{
emergency &&

<div className="emergencyBox">

<h2>
🚨 Emergency Activated
</h2>

<p>✅ Location shared successfully</p>

<p>🏥 Nearby hospitals notified</p>

<p>👨‍⚕️ Doctors are checking availability</p>

<p>📞 Emergency contacts alerted</p>


</div>

}



</section>





<section className="cards">


<div className="card">

❤️

<h3>
Heart Rate
</h3>

<p>
72 BPM
</p>

</div>



<div className="card">

🩸

<h3>
SpO2
</h3>

<p>
98%
</p>

</div>



<div className="card">

🌡️

<h3>
Temperature
</h3>

<p>
36.5°C
</p>

</div>




<div className="card">

💉

<h3>
Blood Pressure
</h3>

<p>
120/80
</p>

</div>



</section>


</div>

)

}


export default Dashboard;