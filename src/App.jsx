import React, { useState } from 'react'

const App = () => {

  const [form, setForm] = useState({
      name: "",
      email: "",
      Acc_number: "",
      IFSC_Code: "",
      Bank_name: "",
      Acc_Type: "",
      branch: ""
    })

  const [submit, setSubmit] = useState(null);

  const handleChange = (e) =>{
    setForm({...form, [e.target.name] : e.target.value})
  }

  const [errors, setErrors] = useState({})

  // validation logic
  const validate = () => {
    let newErrors = {}

    if (!form.name.trim()) newErrors.name = "Name is required"

    if (!form.email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email"
    }

    if (!form.Acc_number) {
      newErrors.Acc_number = "Account number is required"
    } else if (!/^\d{8,18}$/.test(form.Acc_number)) {
      newErrors.Acc_number = "Account number must be 9-18 digits"
    }

    if (!form.IFSC_Code) {
      newErrors.IFSC_Code = "IFSC Code is required"
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.IFSC_Code)) {
      newErrors.IFSC_Code = "Enter valid IFSC (e.g. SBIN0001234)"
    }

    if (!form.Bank_name.trim()) newErrors.Bank_name = "Bank name is required"

    if (!form.Acc_Type || form.Acc_Type === "Select") {
      newErrors.Acc_Type = "Please select account type"
    }

    if (!form.branch.trim()) newErrors.branch = "Branch name is required"

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }


  const handleSubmit = (e) => {
    e.preventDefault()
     if (validate()) {
      setSubmit(form)
      setErrors({})
    } else {
      setSubmit(null)
    }
  }


  return (
    <>
    <div className='bg-green-200 p-6'>
      <div className='max-w-md mx-auto bg-white p-6 mt-2 border rounded-3xl shadow-2xl'>
        <h1 className='text-3xl font-semibold text-center mb-6 underline'>Bank Account Details Form</h1>

        <form className='space-y-4' onSubmit={handleSubmit}>

          {/* Name */}
          <div className='space-y-2'>
            <label className='block font-semibold'>Name :</label>
            <input type="text" placeholder='Enter your name' className='w-full block border p-1 rounded' name='name' value={form.name} onChange={handleChange}/>

            {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className='space-y-2'>
            <label className='block font-semibold'>Email :</label>
            <input type="Email" placeholder='Enter your Email' className='w-full block border p-1 rounded' name='email' value={form.email} onChange={handleChange}/>
            {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
          </div>

          {/* Account Number */}
          <div className='space-y-2'>
            <label className='block font-semibold'>Account Number :</label>
            <input type="number" placeholder='Enter your Acc.No' className='w-full block border p-1 rounded' name='Acc_number' value={form.Acc_number} onChange={handleChange}/>
             {errors.Acc_number && <p className="text-red-600 text-sm">{errors.Acc_number}</p>}
          </div>

          {/* IFSC Code */}
          <div className='space-y-2'>
            <label className='block font-semibold'>IFSC Code :</label>
            <input type="text" className='w-full block border p-1 rounded' name='IFSC_Code' value={form.IFSC_Code} onChange={handleChange}/>
             {errors.IFSC_Code && <p className="text-red-600 text-sm">{errors.IFSC_Code}</p>}
          </div>

          {/* Bank Name */}
          <div className='space-y-2'>
            <label className='block font-semibold'>Bank Name :</label>
            <input type="text" className='w-full block border p-1 rounded' name='Bank_name' value={form.Bank_name} onChange={handleChange}/>
             {errors.Bank_name && <p className="text-red-600 text-sm">{errors.Bank_name}</p>}
          </div>

          {/* Account Type */}
          <div className='space-y-2'>
            <label className='block font-semibold'>Account Type :</label>

            <select name='Acc_Type' className='w-full border text-center p-1 rounded' value={form.Acc_Type} onChange={handleChange}>
              <option value="Select">--Select--</option>
              <option value="fixed">Fixed</option>
              <option value="Savings">Savings</option>
              <option value="Salary">Salary</option>
              <option value="Fixed">Fixed Deposit</option>
              <option value="Current">Current</option>
            </select>
            {errors.Acc_Type && <p className="text-red-600 text-sm">{errors.Acc_Type}</p>}
            
          </div>

          {/* Branch */}
          <div className='space-y-2'>
            <label className='block font-semibold'>Branch :</label>
            <input type="text" className='w-full block border p-1 rounded' name='branch' value={form.branch} onChange={handleChange}/>
            {errors.branch && <p className="text-red-600 text-sm">{errors.branch}</p>}
          </div>

          {/* Submit */}
          <button  type='submit' className='w-full bg-green-800 p-2 rounded hover:bg-green-900 text-white cursor-pointer'>
            Submit
          </button>

        </form>

        </div>

          {
            submit && (
              <div className='mt-8 border pt-4 max-w-md mx-auto p-6  bg-white rounded-3xl shadow-2xl'>
                <h3 className='text-2xl font-bold mb-4 text-center underline'>Bank Details Submitted</h3>
                <p><b>Name : </b>{submit.name}</p>
                <p><b>Email : </b>{submit.email}</p>
                <p><b>Acc_number : </b>{submit.Acc_number}</p>
                <p><b>IFSC_Code : </b>{submit.IFSC_Code}</p>
                <p><b>Bank_name : </b>{submit.Bank_name}</p>
                <p><b>Acc_Type : </b>{submit.Acc_Type}</p>
                <p><b>branch : </b>{submit.branch}</p>
              </div>
            )
          }

    </div>
    </>
  )
}

export default App
