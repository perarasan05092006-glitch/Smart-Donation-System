import {
  HeartPulse,
  BookOpen,
  Search,
  Droplet,
  MapPin,
  Phone,
  MessageCircle,
  Plus
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DonorDirectory() {

  const [donors,setDonors] = useState([]);
  const [search,setSearch] = useState("");
  const [groupFilter,setGroupFilter] = useState("All");

  
  useEffect(()=>{
    fetchDonors();
  },[]);

  const fetchDonors = async ()=>{
    try{
      const res = await axios.get(
        "http://localhost:5000/api/donor/all"
      );

      
      const formatted = res.data.map(d=>({
        ...d,
        showPhone:false,
        requested:false
      }));

      setDonors(formatted);

    }catch(err){
      alert("Error loading donors");
    }
  };

  
  const showContact=(id)=>{
    const updated = donors.map(d=>{
      if(d._id===id){
        return {...d,showPhone:true};
      }
      return d;
    });

    setDonors(updated);
  };

  const sendRequest=(id)=>{
    const updated = donors.map(d=>{
      if(d._id===id){
        return {...d,requested:true};
      }
      return d;
    });

    setDonors(updated);
  };

  const filteredDonors = donors.filter(d=>{
    const matchSearch =
      d.name?.toLowerCase().includes(search.toLowerCase()) ||
      d.location?.toLowerCase().includes(search.toLowerCase());

    const matchGroup =
      groupFilter==="All" || d.group===groupFilter;

    return matchSearch && matchGroup;
  });

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen px-6 py-10">

        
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

            <Link to="/registerdonor">
              <button className="bg-red-600 text-white px-6 py-3 rounded-xl shadow hover:bg-red-700">
                Register as Donor
              </button>
            </Link>

          </div>

        </div>

        
        <div className="flex justify-center mb-10">
          <div className="bg-red-100 rounded-full p-1 flex gap-2">

            <Link to="/blood" className="px-6 py-2 text-gray-600">
              Blood Requests
            </Link>

            <button className="bg-red-600 text-white px-6 py-2 rounded-full">
              Donor Directory
            </button>

            <Link to="/donorhistory" className="px-6 py-2 text-gray-600">
              Donor History
            </Link>

            <Link to="/requestblood" className="px-6 py-2 text-gray-600">
              Request Blood
            </Link>

          </div>
        </div>

        
        <div className="max-w-6xl mx-auto bg-white p-5 rounded-2xl shadow flex gap-4 items-center mb-10">

          <div className="flex items-center border rounded-xl px-4 py-2 w-full">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or location..."
              className="outline-none ml-2 w-full"
              onChange={(e)=>setSearch(e.target.value)}
            />
          </div>

          <select
            className="border rounded-xl px-4 py-2"
            onChange={(e)=>setGroupFilter(e.target.value)}
          >
            <option value="All">All Groups</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>O+</option>
            <option>O-</option>
            <option>AB+</option>
            <option>AB-</option>
          </select>

          <div className="border px-4 py-2 rounded-xl font-semibold">
            {filteredDonors.length} Registered Donors
          </div>

        </div>

        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredDonors.map((donor) => (
            <div
              key={donor._id}
              className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-5 rounded-full">
                  <Droplet className="text-red-600" size={30} />
                </div>
              </div>

              <h2 className="text-xl font-bold text-center">
                {donor.name}
              </h2>

              <div className="flex justify-center mt-2">
                <span className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm">
                  Group {donor.group}
                </span>
              </div>

              <div className="flex justify-center items-center gap-2 mt-4 text-gray-500">
                <MapPin size={16} />
                {donor.location}
              </div>

              <div className="mt-6 flex flex-col gap-3">

                <button
                  onClick={()=>showContact(donor._id)}
                  className="border rounded-xl py-2 flex justify-center items-center gap-2 hover:bg-gray-50">
                  <Phone size={16}/>
                  {donor.showPhone ? donor.phone : "Contact"}
                </button>

                <button
                  onClick={()=>sendRequest(donor._id)}
                  className="bg-gray-200 rounded-xl py-2 flex justify-center items-center gap-2 hover:bg-gray-300">
                  <MessageCircle size={16}/>
                  {donor.requested ? "Request Sent" : "Request"}
                </button>

              </div>

            </div>
          ))}

        </div>

        
        <button className="fixed bottom-10 right-10 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700">
          <Plus />
        </button>

        <div className="text-center mt-20 text-gray-500">
          © 2026 Smart Donation System.
        </div>

      </div>
    </>
  );
}