import React from 'react'
import { useState } from 'react';
const Card = ({val,index,users,setUsers, setFormData,formData,setIsEdit,isEdit}) => {
    const handleDlt = (idx)=>{
// console.log(index);

let filterdData = users.filter((value,index)=>{
    if(idx!==index)
        return true
})
setUsers(filterdData)

    }

    const handleEdit = (idx)=>{
        console.log("index",idx);
    let isSelected = users[idx]
    setFormData(isSelected)
    // console.log(formData);
    setIsEdit(idx)
 
  
        
    }
    console.log( "is edit",isEdit);
    
  return (
    <div className="w-64 mt-6 bg-white rounded-xl shadow-md p-4 border border-gray-100">

      <div className="flex items-center gap-3 mb-4">
        <img
          src={val.url}
          alt="Rahul"
          className="w-12 h-12 rounded-full object-cover"
        />

        <div>
          <h2 className="text-base font-bold text-gray-800">
            {val.name}
          </h2>
          <p className="text-xs text-gray-500">
            {val.email}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700"
        onClick={()=>{
            handleEdit(index)
            setIsEdit(index)
        }}>
          Edit
        </button>

        <button className="flex-1 bg-red-500 text-white text-sm py-2 rounded-lg hover:bg-red-600"
        onClick={()=>{
            handleDlt(index)
        }}>
          Delete
        </button>
      </div>

    </div>
  )
}

export default Card