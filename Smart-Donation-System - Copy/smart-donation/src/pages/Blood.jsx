import {
  HeartPulse,
  BookOpen,
  Phone,
  Heart,
  MapPin,
  Plus
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Blood() {

  const [requests,setRequests] = useState([]);

  // ⭐ VERY IMPORTANT
  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("name");
  const userPhone = localStorage.getItem("phone");
  const userLocation = localStorage.getItem("location");

  useEffect(()=>{
    fetchRequests();
  },[]);

  const fetchRequests = async ()=>{
    try{
      const res = await axios.get("http://localhost:5000/api/blood/all");
      setRequests(res.data);
    }catch(err){
      alert("Error fetching blood requests");
    }
  };

  const showPhone=(id)=>{
    const updated = requests.map(r =>
      r._id===id ? {...r,showPhone:true} : r
    );
    setRequests(updated);
  };

  const sendHelp = async(id)=>{
    try{

      await axios.put(
        `http://localhost:5000/api/blood/help/${id}`,
        {
          userId,
          helperName:userName,
          helperPhone:userPhone,
          helperLocation:userLocation
        }
      );

      fetchRequests();

    }catch(err){
      alert("Error sending help");
    }
  };

  const critical = requests.filter(r=>r.urgency==="Critical" || r.urgency==="Emergency");
  const normal = requests.filter(r=>r.urgency==="Normal");

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen px-6 py-10">

        {/* HEADER */}
        <div className="max-w-6xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-6 flex items-center justify-between mb-10">

          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-3 rounded-xl">
              <HeartPulse className="text-red-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-red-700">
                Life Saver Network
              </h1>
              <p className="text-gray-600">
                Connecting blood donors with patients in need.
              </p>
            </div>
          </div>

          <div className="flex gap-4">

            <Link
              to="/guidelines"
              className="flex items-center gap-2 border border-red-300 px-4 py-2 rounded-xl text-red-600 hover:bg-red-100"
            >
              <BookOpen size={18} />
              Donor Guidelines
            </Link>

            <Link to="/registerdonor" onClick={()=>localStorage.removeItem("editDonor")} >
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg">
                Register as Donor
              </button>
            </Link>

          </div>

        </div>

        {/* TABS */}
        <div className="flex justify-center mb-10">
          <div className="bg-red-100 rounded-full p-1 flex gap-2">

            <Link to="/blood" className="bg-red-600 text-white px-6 py-2 rounded-full">
              Blood Requests
            </Link>

            <Link to="/donordirectory" className="px-6 py-2 text-gray-600">
              Donor Directory
            </Link>

            <Link to="/donorhistory" className="px-6 py-2 text-gray-600">
              Donor History
            </Link>

            <Link to="/requestblood" onClick={()=>localStorage.removeItem("editBlood")} className="px-6 py-2 text-gray-600">
              Request Blood
            </Link>

          </div>
        </div>

        {/* CRITICAL */}
        <div className="max-w-6xl mx-auto mb-12">

          <h2 className="text-xl font-bold text-red-700 mb-6">
            ⚠ Critical Requests
          </h2>

          <div className="flex gap-6 flex-wrap">

          {critical.map(req=>(

          <div key={req._id}
            className="bg-white rounded-2xl shadow-md border-l-4 border-red-600 p-6 w-96">

            <div className="flex justify-between items-center mb-6">

              <div className="bg-red-50 border rounded-xl px-4 py-3 text-center">
                <p className="text-xs text-gray-500">GROUP</p>
                <p className="text-2xl font-bold text-red-600">{req.group}</p>
              </div>

              <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
                {req.urgency.toUpperCase()}
              </span>

            </div>

            <h3 className="text-lg font-semibold mb-2">
              {req.name}
            </h3>

            <div className="flex items-center gap-2 text-gray-500 mb-3">
              <MapPin size={16}/>
              {req.location}
            </div>

            {req.showPhone && (
              <div className="border border-red-200 bg-red-50 text-red-600 rounded-xl px-4 py-2 mb-3 text-center font-semibold">
                📞 {req.phone}
              </div>
            )}

            <div className="flex gap-3">

              <button
                onClick={()=>showPhone(req._id)}
                className="border border-red-300 px-4 py-2 rounded-xl w-full flex justify-center items-center gap-2 hover:bg-red-50 text-red-600">
                <Phone size={16}/>
                Contact
              </button>

              <button
                onClick={()=>sendHelp(req._id)}
                className="px-4 py-2 rounded-xl w-full flex justify-center items-center gap-2 text-white bg-red-600 hover:bg-red-700">
                <Heart size={16}/>
                Help
              </button>

            </div>

          </div>

          ))}

          </div>

        </div>

        {/* NORMAL */}
        <div className="max-w-6xl mx-auto mb-20">

          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Blood Requests
          </h2>

          <div className="bg-white rounded-xl shadow p-4">

            <div className="grid grid-cols-5 text-gray-500 text-sm font-semibold border-b pb-3">
              <span>Group</span>
              <span>Requester</span>
              <span>Location</span>
              <span>Posted</span>
              <span>Action</span>
            </div>

            {normal.map(req=>(

            <div key={req._id} className="grid grid-cols-5 py-4 text-sm">

              <span className="font-bold text-red-600">{req.group}</span>
              <span>{req.name}</span>
              <span>{req.location}</span>
              <span>Now</span>

              <button
                onClick={()=>sendHelp(req._id)}
                className="text-red-600 font-semibold hover:underline">

                {req.helpers?.includes(userId)
                  ? "Request Sent"
                  : "Help"}

              </button>

            </div>

            ))}

          </div>

        </div>

        <button className="fixed bottom-10 right-10 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700">
          <Plus />
        </button>

        <div className="text-center text-gray-500 text-sm">
          © 2026 Smart Donation System. Helping communities thrive.
        </div>

      </div>
    </>
  );
}