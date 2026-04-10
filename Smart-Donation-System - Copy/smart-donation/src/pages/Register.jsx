import { Heart, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Register() {

const navigate = useNavigate();

const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [formData, setFormData] = useState({
firstName: "",
lastName: "",
email: "",
phone: "",
password: "",
confirmPassword: ""
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});
};

const validateForm = () => {


const nameRegex = /^[A-Za-z ]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{10}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&*!]).{6,}$/;

if (!nameRegex.test(formData.firstName)) {
  alert("First Name must be minimum 3 letters");
  return false;
}

if (!emailRegex.test(formData.email)) {
  alert("Enter valid Email");
  return false;
}

if (!phoneRegex.test(formData.phone)) {
  alert("Phone must be 10 digits");
  return false;
}

if (!passwordRegex.test(formData.password)) {
  alert("Password must contain 1 Capital, 1 Number, 1 Special Character");
  return false;
}

if (formData.password !== formData.confirmPassword) {
  alert("Passwords do not match");
  return false;
}

return true;


};

const handleRegister = async () => {


if (!validateForm()) return;

try {

  const res = await axios.post(
    "http://localhost:5000/api/auth/register",
    formData
  );

  alert(res.data.message);
  navigate("/login");

} catch (err) {
  alert(err.response?.data?.message || "Registration Failed");
}


};

return ( <div className="min-h-screen grid grid-cols-2">


  
  <div className="bg-[#F7EFE6] flex flex-col justify-center items-center p-12 relative">

    <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-600">
      <ArrowLeft size={18}/> Back to Home
    </Link>

    <div className="bg-white rounded-3xl p-10 shadow-md mb-10">
     <img src="/projectphoto.jpg" className="w-[450px]" />
    </div>

    <h1 className="text-4xl font-bold text-center mb-4">
      One Platform, Two Ways to Give
    </h1>

  </div>

  
  <div className="flex flex-col justify-center px-20">

    <div className="bg-orange-100 w-14 h-14 flex items-center justify-center rounded-xl mb-6">
      <Heart className="text-orange-500"/>
    </div>

    <h1 className="text-4xl font-bold mb-2">Create Account</h1>

    <div className="bg-gray-100 p-1 rounded-full flex mb-8 w-[320px]">
      <Link to="/login" className="flex-1 py-2 text-center text-gray-600">Login</Link>
      <Link to="/register" className="flex-1 py-2 bg-white shadow rounded-full text-center">Register</Link>
    </div>

    <div className="grid grid-cols-2 gap-4 mb-4">
      <input
        name="firstName"
        placeholder="First Name"
        onChange={handleChange}
        className="border p-3 rounded-xl"
      />
      <input
        name="lastName"
        placeholder="Last Name"
        onChange={handleChange}
        className="border p-3 rounded-xl"
      />
    </div>

    <input
      name="email"
      placeholder="Email"
      onChange={handleChange}
      className="border p-3 rounded-xl mb-4"
    />

    <input
      name="phone"
      placeholder="Phone Number"
      onChange={handleChange}
      className="border p-3 rounded-xl mb-4"
    />

    <div className="relative mb-4">
      <input
        name="password"
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        onChange={handleChange}
        className="border p-3 rounded-xl w-full"
      />
      <div
        className="absolute right-4 top-3 cursor-pointer"
        onClick={()=>setShowPassword(!showPassword)}
      >
        {showPassword ? <EyeOff/> : <Eye/>}
      </div>
    </div>

    <div className="relative mb-6">
      <input
        name="confirmPassword"
        type={showConfirmPassword ? "text" : "password"}
        placeholder="Confirm Password"
        onChange={handleChange}
        className="border p-3 rounded-xl w-full"
      />
      <div
        className="absolute right-4 top-3 cursor-pointer"
        onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
      >
        {showConfirmPassword ? <EyeOff/> : <Eye/>}
      </div>
    </div>

    <button
      onClick={handleRegister}
      className="bg-orange-500 text-white py-3 rounded-xl text-lg font-semibold"
    >
      Create Account →
    </button>

  </div>

</div>


);
}