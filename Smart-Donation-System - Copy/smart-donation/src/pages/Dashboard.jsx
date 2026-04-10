import Navbar from "../components/Navbar";
import { UtensilsCrossed, HeartPulse, Droplet, Trash2, Pencil, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {

  const navigate = useNavigate();

  const [foods,setFoods] = useState([]);
  const [bloodReq,setBloodReq] = useState([]);
  const [donors,setDonors] = useState([]);
  const [activities,setActivities] = useState([]);

  useEffect(()=>{
    loadDashboard();
  },[]);

  
  const loadDashboard = async ()=>{
    try{

      const userId = localStorage.getItem("userId");

      if(!userId){
        alert("Please login first");
        navigate("/login");
        return;
      }

      const res = await axios.get(
        `http://localhost:5000/api/dashboard/${userId}`
      );

      console.log(res.data);

      setFoods(res.data.foods || []);
      setBloodReq(res.data.bloodRequests || []);
      setDonors(res.data.donors || []);
      setActivities(res.data.activities || []);

    }catch(err){
      alert("Error loading dashboard");
    }
  };

  
  const deleteFood = async (id)=>{
    try{
      await axios.delete(
        `http://localhost:5000/api/food/delete/${id}`
      );
      alert("Food Deleted");
      loadDashboard();
    }catch{
      alert("Error deleting food");
    }
  };

  
  const deleteBlood = async (id)=>{
    try{
      await axios.delete(
        `http://localhost:5000/api/blood/delete/${id}`
      );
      alert("Blood Request Deleted");
      loadDashboard();
    }catch{
      alert("Error deleting blood");
    }
  };

  
  const deleteDonor = async (id)=>{
    try{
      await axios.delete(
        `http://localhost:5000/api/donor/delete/${id}`
      );
      alert("Donor Deleted");
      loadDashboard();
    }catch{
      alert("Error deleting donor");
    }
  };

  
  const updateFood = (food)=>{
    localStorage.setItem("editFood",JSON.stringify(food));
    navigate("/donatefood");
  };

  const updateBlood = (req)=>{
    localStorage.setItem("editBlood", JSON.stringify(req));
    navigate("/requestblood");
  };

  const updateDonor = (donor)=>{
    localStorage.setItem("editDonor",JSON.stringify(donor));
    navigate("/registerdonor");
  };

  return (
    <>
      <Navbar/>

      <div className="bg-gray-50 min-h-screen p-10">

        <h1 className="text-3xl font-bold mb-10">
          Your Active Posts
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
              <UtensilsCrossed/> Your Food Listings
            </h2>

            {foods.map(food=>(
              <div key={food._id} className="border rounded-xl p-4 mb-4">
                <h3 className="font-semibold">{food.description}</h3>
                <p className="text-gray-500 text-sm">
                  {food.quantity} • {food.location}
                </p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={()=>updateFood(food)}
                    className="flex-1 border py-2 rounded-xl flex items-center justify-center gap-2">
                    <Pencil size={16}/> Edit
                  </button>

                  <button
                    onClick={()=>deleteFood(food._id)}
                    className="flex-1 border border-red-400 text-red-500 py-2 rounded-xl flex items-center justify-center gap-2">
                    <Trash2 size={16}/> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
              <HeartPulse/> Your Blood Requests
            </h2>

            {bloodReq.map(req=>(
              <div key={req._id} className="border rounded-xl p-4 mb-4">
                <h3 className="font-semibold">Group {req.group}</h3>
                <p className="text-gray-500 text-sm">{req.location}</p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={()=>updateBlood(req)}
                    className="flex-1 border py-2 rounded-xl flex items-center justify-center gap-2">
                    <Pencil size={16}/> Edit
                  </button>

                  <button
                    onClick={()=>deleteBlood(req._id)}
                    className="flex-1 border border-red-400 text-red-500 py-2 rounded-xl flex items-center justify-center gap-2">
                    <Trash2 size={16}/> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

         
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
              <Droplet/> Your Donor Register
            </h2>

            {donors.map(donor=>(
              <div key={donor._id} className="border rounded-xl p-4 mb-4">
                <h3 className="font-semibold">{donor.name}</h3>
                <p className="text-gray-500 text-sm">
                  Group {donor.group} • {donor.location}
                </p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={()=>updateDonor(donor)}
                    className="flex-1 border py-2 rounded-xl flex items-center justify-center gap-2">
                    <Pencil size={16}/> Edit
                  </button>

                  <button
                    onClick={()=>deleteDonor(donor._id)}
                    className="flex-1 border border-red-400 text-red-500 py-2 rounded-xl flex items-center justify-center gap-2">
                    <Trash2 size={16}/> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </>
  );
}