import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterDonor() {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    group:"",
    phone:"",
    location:""
  });

  const [editId,setEditId] = useState(null);

  useEffect(()=>{
    const editDonor = JSON.parse(localStorage.getItem("editDonor"));
    if(editDonor){
      setForm(editDonor);
      setEditId(editDonor._id);
    }else {
      setEditId(null);
    }
  },[]);

  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async()=>{

    const userId = localStorage.getItem("userId");
    const name = form.name.trim();
    const group = form.group.trim();
    const phone = form.phone.trim();
    const location = form.location.trim();

    
    if(!name || !group || !phone || !location){
      alert("Please fill all fields");
      return;
    }

    
    if(name.length < 3){
      alert("Name must be at least 3 characters");
      return;
    }

    
    if(!/^[0-9]{10}$/.test(phone)){
      alert("Phone must be exactly 10 digits");
      return;
    }

    
    const validGroups = ["A+","A-","B+","B-","O+","O-","AB+","AB-"];
    if(!validGroups.includes(group)){
      alert("Please select valid blood group");
      return;
    }

    
    if(location.length < 3){
      alert("Location must be at least 3 characters");
      return;
    }

    try{

      if(editId){

        await axios.put(
          `http://localhost:5000/api/donor/update/${editId}`,
          { name, group, phone, location, userId  }
        );

        alert("Donor Updated Successfully");
        localStorage.removeItem("editDonor");

      }else{

        const res = await axios.post(
          "http://localhost:5000/api/donor/register",
          { name, group, phone, location, userId }
        );

        alert(res.data.message || "Registration Completed Successfully");
      }

      navigate("/donordirectory");

    }catch(err){
      alert(
        err.response?.data?.message ||
        "Error saving donor"
      );
    }

  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 py-10">

        <Link to="/blood">
          <button className="mb-6 text-gray-700 cursor-pointer">
            ← Back to Blood Donation
          </button>
        </Link>

        <div className="bg-white shadow-lg rounded-xl border-t-4 border-red-600">

          <div className="text-center p-8 bg-red-50 rounded-t-xl">
            <div className="flex justify-center mb-4">
              <div className="bg-white p-4 rounded-xl shadow">❤️</div>
            </div>

            <h2 className="text-3xl font-bold text-red-900">
              Become a Hero
            </h2>

            <p className="text-red-700 mt-2">
              Register as a blood donor and save lives in your community.
            </p>
          </div>

          <div className="p-8 space-y-6">

            <div>
              <label className="block mb-2 font-medium">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Enter your full name"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 font-medium">Blood Group</label>
                <select
                  name="group"
                  value={form.group}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="">Select Group</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>O+</option>
                  <option>O-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium">Contact Number</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="text"
                  placeholder="Your phone number"
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>

            </div>

            <div>
              <label className="block mb-2 font-medium">Your Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                type="text"
                placeholder="e.g. Downtown, City Name"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex gap-3">
              <span>➡</span>
              <p className="text-gray-700">
                By registering, you agree to be contacted for blood donation
                requests matching your blood group in your area.
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-red-700 transition">
              {editId ? "Update Donor" : "Complete Registration"}
            </button>

          </div>

        </div>

        <p className="text-center text-gray-500 mt-10">
          © 2026 Smart Donation System. Helping communities thrive.
        </p>

      </div>
    </>
  );
}

export default RegisterDonor;