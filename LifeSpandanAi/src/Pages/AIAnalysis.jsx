 import { useState } from "react";
//import "./AIAnalysis.css";


function AIAnalysis(){

const [symptoms,setSymptoms] = useState("");
const [result,setResult] = useState("");


const analyzeHealth = ()=>{


if(
symptoms.toLowerCase().includes("vomiting") ||
symptoms.toLowerCase().includes("fever") ||
symptoms.toLowerCase().includes("dizziness")
)

{

setResult(
"⚠️ Possible Heat Exhaustion Risk\n\n" +
"• Drink enough water\n" +
"• Move to a cooler place\n" +
"• Take rest\n" +
"• Consult doctor if symptoms increase"
);

}


else

{

setResult(
"✅ No major risk detected.\nContinue monitoring your health."
);

}


}



return(

<div className="ai-container">


<h1>🤖 AI Health Analysis</h1>

<p>
Describe your symptoms and get instant health guidance
</p>


<textarea

placeholder="Example: fever, vomiting, dizziness"

value={symptoms}

onChange={(e)=>setSymptoms(e.target.value)}

></textarea>



<button onClick={analyzeHealth}>
Analyze Symptoms
</button>



<div className="analysis-result">

{result}

</div>


</div>

)

}


export default AIAnalysis;