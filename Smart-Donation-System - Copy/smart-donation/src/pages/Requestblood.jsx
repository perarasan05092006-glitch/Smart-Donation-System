import { HeartPulse, BookOpen, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";

export default function RequestBlood() {

const navigate = useNavigate();

const [form,setForm] = useState({
name:"",
group:"",
location:"",
phone:"",
urgency:"Normal",
expiryTime:""
});

const [editId,setEditId] = useState(null);


// LOAD EDIT DATA
useEffect(()=>{

const editBlood = JSON.parse(localStorage.getItem("editBlood"));

if(editBlood){

const formattedTime = editBlood.expiryTime
? new Date(editBlood.expiryTime).toISOString().slice(0,16)
: "";

setForm({
name: editBlood.name || "",
group: editBlood.group || "",
location: editBlood.location || "",
phone: editBlood.phone ? String(editBlood.phone) : "",
urgency: editBlood.urgency || "Normal",
expiryTime: formattedTime
});

setEditId(editBlood._id);

}

},[]);


const handleChange=(e)=>{
setForm({
...form,
[e.target.name]:e.target.value
});
};


const handleSubmit = async ()=>{

// ⭐ FIX — correct id name
const requesterEmail = localStorage.getItem("email");
const requesterId = localStorage.getItem("userId");
const userId = localStorage.getItem("userId");
if(!requesterId || !userId){
alert("Login required");
return;
}

// ⭐ FIX — trim safe
const name = String(form.name).trim();
const location = String(form.location).trim();
const phone = String(form.phone).trim();

if(!name || !form.group || !location || !phone || !form.expiryTime){
alert("Please fill all fields");
return;
}

if(name.length < 3){
alert("Name must be at least 3 characters");
return;
}

if(location.length < 5){
alert("Enter proper hospital/location");
return;
}

if(!/^[0-9]{10}$/.test(phone)){
alert("Phone must be 10 digits");
return;
}

const now = new Date();
const selectedExpiry = new Date(form.expiryTime);

if(selectedExpiry <= now){
alert("Expiry time must be future");
return;
}

try{

if(editId){

await axios.put(
`http://localhost:5000/api/blood/update/${editId}`,
{ ...form , requesterId, userId}     // ⭐ FIX HERE
);

alert("Blood Request Updated");

localStorage.removeItem("editBlood");
setEditId(null);

}else{

await axios.post(
"http://localhost:5000/api/blood/add",
{ ...form , requesterId ,userId ,requesterEmail}     // ⭐ FIX HERE
);

alert("Request Broadcasted");

}

navigate("/blood");

}catch(err){
console.log(err.response?.data);
alert("Error Saving Blood Request");
}

};

return ( <> <Navbar /> <div className="bg-gray-50 min-h-screen px-6 py-10"> {/* HEADER */} <div className="max-w-6xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-6 flex items-center justify-between mb-10"> <div className="flex items-center gap-4"> <div className="bg-red-100 p-3 rounded-xl"> <HeartPulse className="text-red-600" /> </div> <div> <h1 className="text-2xl font-bold text-red-700"> Life Saver Network </h1> <p className="text-gray-600"> Connecting blood donors with patients in need. </p> </div> </div> <div className="flex gap-4"> <Link to="/guidelines" className="flex items-center gap-2 border border-red-300 px-4 py-2 rounded-xl text-red-600 hover:bg-red-100" > <BookOpen size={18} /> Donor Guidelines </Link> <Link to="/registerdonor"> <button className="bg-red-600 text-white px-6 py-3 rounded-xl shadow hover:bg-red-700"> Register as Donor </button> </Link> </div> </div> {/* TABS */} <div className="flex justify-center mb-10"> <div className="bg-red-100 rounded-full p-1 flex gap-2"> <Link to="/blood" className="px-6 py-2 text-gray-600"> Blood Requests </Link> <Link to="/donordirectory" className="px-6 py-2 text-gray-600"> Donor Directory </Link> <Link to="/donorhistory" className="px-6 py-2 text-gray-600"> Donor History </Link> <button className="bg-red-600 text-white px-6 py-2 rounded-full"> Request Blood </button> </div> </div> {/* FORM */} <div className="max-w-3xl mx-auto bg-white border border-red-100 rounded-2xl shadow p-8"> <div className="flex items-center gap-2 mb-2"> <AlertCircle className="text-red-600" /> <h2 className="text-2xl font-bold text-gray-800"> Create Blood Request </h2> </div> <p className="text-gray-500 mb-8"> Provide accurate details. This will be broadcasted to all registered donors. </p> <div className="grid grid-cols-2 gap-6"> <input name="name" value={form.name} onChange={handleChange} placeholder="Patient Name" className="border rounded-xl px-4 py-3" /> <select name="group" value={form.group} onChange={handleChange} className="border rounded-xl px-4 py-3" > <option value="">Select Group</option> <option>A+</option> <option>O+</option> <option>B+</option> <option>O-</option> </select> <input name="location" value={form.location} onChange={handleChange} placeholder="Hospital / Location" className="border rounded-xl px-4 py-3 col-span-2" /> <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border rounded-xl px-4 py-3" /> <select name="urgency" value={form.urgency} onChange={handleChange} className="border rounded-xl px-4 py-3" > <option>Normal</option> <option>Critical</option> <option>Emergency</option> </select> <div className="col-span-2"> <label className="text-sm font-medium"> Needed Till (Expiry Time) </label> <input type="datetime-local" name="expiryTime" value={form.expiryTime} onChange={handleChange} className="border rounded-xl px-4 py-3 w-full" /> </div> </div> <button onClick={handleSubmit} className="bg-red-600 text-white w-full mt-8 py-4 rounded-xl text-lg font-semibold"> {editId ? "Update Request" : "Broadcast Request"} </button> </div> </div> </> ); }