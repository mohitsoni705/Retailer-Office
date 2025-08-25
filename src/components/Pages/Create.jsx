import React, { useState } from 'react'
import axios from 'axios';
import SuccessDailog from '../SuccessDailog';
import FailedDailog from '../FailedDailog';
const Create = () => {
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showFailedDailog, setShowFailedDailog] = useState(false);

  const [formData, setFormData] = useState({ 
      name:"",
      phone:"",
      amount:"",
      problem:"",
      solution:"",
      modelNo:"",
      mobileBrand:"",
      mobileModel:"",
      otherSolution:"",
      otherProblem:"",
    })
     
  const handleChange =(e)=>{
          const { name, value } = e.target;
         setFormData(prev => ({ ...prev, [name]: value }));
        }
  

  const inputClass = 'border border-[#2f3336ff] text-gray-900 text-sm  focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-black dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
  const labelClass = 'font-medium text-large text-white mb-1'

  console.log(formData.name , formData.phone , formData.amount , formData.problem, formData.otherProblem, formData.solution, formData.otherSolution, formData.mobileBrand, formData.modelNo, formData.mobileModel);


  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      await axios.post("http://localhost:5000/api/customers/add",formData);
      setShowSuccessDialog(true); 
    }catch(error){
      setShowFailedDailog(true);
      console.error("Error adding customer:", error);
    }
    setFormData({
      name: "",
      phone: "",
      amount: "",
      problem: "",
      solution: "",
      modelNo: "",
      mobileBrand: "",
      mobileModel: "",
      otherSolution: "",
      otherProblem: "",
    }); 
  }
  return (
    <div>
      <form className='flex flex-col gap-4 p-4 ' onSubmit={handleSubmit}>

        <label className={labelClass}>Customer Name</label>
        <input type="text" placeholder="Type customer name" required={true} name="name" value={formData.name} className={inputClass} onChange={handleChange} />

        <label className={labelClass}>Customer Number</label>
        <input type="number" placeholder="Type customer number" required={true} name="phone" value={formData.phone} className={inputClass} onChange={handleChange} />

        <label className={labelClass}>Problem</label>
        <select name="problem" value={formData.problem} className={inputClass} onChange={handleChange}>
          <option value="" name="">Select Problem</option>
          <option value="comboBroken" name="comboBroken">Combo broken</option>
          <option value="batteryIssue" name="batteryIssue">Battery issue</option>
          <option value="panelBroken" name="panelBroken">Panel broken</option>
          <option value="chargingIssue" name="chargingIssue">Charging Jack issue</option>
          <option value="other" name="other">Other</option>
        </select>
        {formData.problem ==="other" && (
          <input
            type="text"
            placeholder='Type other problem'
            name="otherProblem"
            value={formData.otherProblem}
            onChange={handleChange}
            className={inputClass}
          />
        )}

        <label className={labelClass}>Solution</label>
        <select name="solution" value={formData.solution} onChange={handleChange} className={inputClass}>
          <option value="">Select Solution</option>
          <option value="comboChanged">Combo changed</option>
          <option value="BatteryChanged">Battery changed</option>
          <option value="PanelChanged">Panel changed</option>
          <option value="CharginJackChanged">Charging Jack changed</option>
          <option value="other">Other</option>
        </select>
        {formData.solution === "other" && (
          <input
            type="text"
            placeholder='Type other solution'
            onChange={handleChange}
            name="other"
            value={formData.otherSolution}
            className={inputClass}
          />
        )}

        <label className={labelClass}>Mobile Brand</label>
        <select
          name="mobileBrand"
          value={formData.mobileBrand}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Select Brand</option>
          <option value="vivo">Vivo</option>
          <option value="samsung">Samsung</option>
          <option value="oppo">Oppo</option>
          <option value="onePlus">OnePlus</option>
          <option value="realme">Realme</option>
          <option value="mi">MI</option>
          <option value="poco">Poco</option>
          <option value="other">Other</option>
        </select>
        {formData.mobileBrand && formData.mobileBrand !== 'other' && (
          <input
            type="text"
            placeholder={`Enter model no. (e.g. ${formData.mobileBrand}:v67)`}
            name="modelNo"
            value={formData.modelNo}
            onChange={handleChange}
            className={inputClass}
          />
        )}
        {formData.mobileBrand === 'other' && (
          <input
            type="text"
            placeholder="Type mobile model"
            name="modelNo"
            value={formData.modelNo}
            onChange={handleChange}
            className={inputClass}
          />
        )}
        <label className={labelClass}>Mobile Model</label>
        <input type="text" placeholder='Enter mobile model (e.g. Vivo:Y67)' className={inputClass} value={formData.mobileModel} name="mobileModel" onChange={handleChange}
        />
        <label className={labelClass}>Amount:</label>
        <input type="text" placeholder='type amount number' className={inputClass} value={formData.amount} onChange={handleChange} name="amount" />

        <button type="submit" className='bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded w-20'>Submit</button>
      </form>
      {showSuccessDialog && (
         <SuccessDailog setShowSuccessDialog={setShowSuccessDialog} />  
      )}
      {
       showFailedDailog &&( 
         <FailedDailog setShowFailedDailog={setShowFailedDailog} />
         )
      }
    </div> 
  )
}

export default Create   