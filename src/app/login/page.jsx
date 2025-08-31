'use client'
import React, { useState } from 'react'

const Login = () => {
  const [formData, setFormData] = useState({ name: "", message: "" })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch("https://merntweeterclone-production.up.railway.app/form_data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
    const data = await res.text()
    console.log(data) // "data received"
  }

  return (
    <div className='h-[100vh] flex items-center justify-center'>
      <form onSubmit={handleSubmit} className='py-20 p-10 border w-[400px] flex flex-col gap-4 border-gray-300'>
        <input 
          type="text" 
          placeholder='name' 
          name='name' 
          value={formData.name}
          onChange={handleChange}
          className='border p-2 w-full border-gray-300' 
        />
        <input 
          type="text" 
          placeholder='message' 
          name='message'
          value={formData.message}
          onChange={handleChange}
          className='border p-2 w-full border-gray-300' 
        />
        <input 
          type="submit" 
          value="Submit" 
          className='border p-2 w-full border-gray-300 cursor-pointer'  
        />
      </form>
    </div>
  )
}

export default Login
