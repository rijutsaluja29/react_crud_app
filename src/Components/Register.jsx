import React, { useEffect, useState } from "react";
import Card from "./Card";


const Register = () => {
     const [isEdit, setIsEdit] = useState(null)
  const [formData, setFormData] = useState({
      url:"",
    name:"",
    email:""
  });
const [users, setUsers] = useState(()=>{
    return JSON.parse(localStorage.getItem("usersData")) ||[]
})
useEffect(()=>{
localStorage.setItem("usersData",JSON.stringify(users))
},[users])
// console.log(users);

//   console.log(formData);
  const handleInp = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.url || !formData.name || !formData.email) {
        alert("Required all fields");
        return;
    }

    if (isEdit !== null) {
        let updatedUsers = users.map((val, index) => {
            if (index === isEdit) {
                return formData;
            }
            return val;
        });

        setUsers(updatedUsers);
        setIsEdit(null);
    } 
    else {
        setUsers((prev) => [...prev, formData]);
    }

    setFormData({
        url: "",
        name: "",
        email: ""
    });
};
   


  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Register Form</h1>

        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Image URL"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            name="url"
            value={formData.url}
            onChange={handleInp}
          />

          <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            name="name"
            value={formData.name}
            onChange={handleInp}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            name="email"
            value={formData.email}
            onChange={handleInp}
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
          >
            Create
          </button>
        </form>
      </div>
<div className="flex flex-wrap gap-5 mt-8">
  {
  
    users.map((val,index)=>(    <Card  val={val} index={index} key={index} users = {users} setUsers = {setUsers} setFormData={ setFormData} formData={formData} setIsEdit={setIsEdit} isEdit={isEdit}/>))
}
</div>
      {/* Cards will come here */}
    </div>
  );
};

export default Register;
