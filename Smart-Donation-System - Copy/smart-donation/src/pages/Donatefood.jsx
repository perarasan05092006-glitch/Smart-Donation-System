import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function DonateFood() {

  const navigate = useNavigate();

  const [formData,setFormData] = useState({
    donorName:"",
    phone:"",
    description:"",
    quantity:"",
    location:"",
    preparedTime:"",
    expiryTime:""
  });

  const [editId,setEditId] = useState(null);

  useEffect(()=>{
    const editFood = JSON.parse(localStorage.getItem("editFood"));
    if(editFood){
      setFormData(editFood);
      setEditId(editFood._id);
    }
  },[]);

  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async()=>{
    const userId = localStorage.getItem("userId");

    const {
      donorName,
      phone,
      description,
      quantity,
      location,
      preparedTime,
      expiryTime
    } = formData;

    
    const name = donorName.trim();
    const desc = description.trim();
    const loc = location.trim();

    
    if(!name || !phone || !desc || !quantity || !loc || !preparedTime || !expiryTime){
      alert("Please fill all fields");
      return;
    }

    
    if(name.length < 3){
      alert("Donor name must be minimum 3 characters");
      return;
    }

    
    if(desc.length < 10){
      alert("Description must be minimum 10 characters");
      return;
    }

   
    if(isNaN(quantity) || quantity <= 0){
      alert("Quantity must be valid number");
      return;
    }

   
    if(loc.length < 5){
      alert("Enter proper pickup location");
      return;
    }

    
    if(!/^[0-9]{10}$/.test(phone)){
      alert("Phone number must be 10 digits");
      return;
    }

    
    const prep = new Date(preparedTime);
    const exp = new Date(expiryTime);
    const now = new Date();

    if(prep < now){
      alert("Prepared time cannot be past");
      return;
    }

    if(exp <= prep){
      alert("Expiry time must be after prepared time");
      return;
    }

    if(exp <= now){
      alert("Expiry time must be future");
      return;
    }

    try{

      if(editId){

        await axios.put(
          `http://localhost:5000/api/food/update/${editId}`,
          {...formData , userId}
        );

        alert("Food Updated Successfully");
        localStorage.removeItem("editFood");

      }else{

        await axios.post("http://localhost:5000/api/food/add", {
  ...formData,
  userId: localStorage.getItem("userId"),
  donorEmail: localStorage.getItem("email")   // ⭐ IMPORTANT
});

        alert("Food Published Successfully");
      }

      navigate("/food");

    }catch(err){
      alert("Error Saving Food");
    }

  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen px-6 py-10">

        <div className="max-w-5xl mx-auto mb-6">
          <Link to="/food">
            <button className="mb-6 text-gray-700 cursor-pointer">
              ← Back to Food Listings
            </button>
          </Link>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-2">
            List Food for Donation
          </h2>

          <p className="text-gray-500 mb-8">
            Fill the details properly so volunteers can collect food quickly.
          </p>

          <div className="grid md:grid-cols-2 gap-5">

            <input
              name="donorName"
              value={formData.donorName}
              onChange={handleChange}
              placeholder="Enter donor / organization name"
              className="border p-3 rounded-lg"
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10 digit phone number"
              className="border p-3 rounded-lg"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Example: Rice, Curry, Chapati for 20 people"
              className="border p-3 rounded-lg col-span-2"
            />

            <input
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Enter number of people (eg: 20)"
              className="border p-3 rounded-lg"
            />

            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Pickup location (eg: Vellore Bus Stand)"
              className="border p-3 rounded-lg"
            />

            
            <div>
              <label className="text-sm font-semibold text-gray-600">
                Prepared Time
              </label>
              <input
                type="datetime-local"
                name="preparedTime"
                value={formData.preparedTime}
                onChange={handleChange}
                className="border p-3 rounded-lg w-full"
              />
            </div>

            
            <div>
              <label className="text-sm font-semibold text-gray-600">
                Expiry Time (Best Before)
              </label>
              <input
                type="datetime-local"
                name="expiryTime"
                value={formData.expiryTime}
                onChange={handleChange}
                className="border p-3 rounded-lg w-full"
              />
            </div>

          </div>

          <button
            onClick={handleSubmit}
            className="mt-8 w-full bg-orange-500 text-white py-3 rounded-xl">
            {editId ? "Update Listing" : "Publish Listing"}
          </button>

        </div>

      </div>
    </>
  );
}