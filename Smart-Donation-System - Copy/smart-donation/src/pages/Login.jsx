import { Heart, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Login() {

const navigate = useNavigate();

const [showPassword, setShowPassword] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = async () => {


if (!email || !password) {
  alert("Enter Email & Password");
  return;
}

try {

  const res = await axios.post(
    "http://localhost:5000/api/auth/login",
    { email, password }
  );
  localStorage.setItem("email", res.data.user.email);
  localStorage.setItem("user", JSON.stringify(res.data.user));
  localStorage.setItem("isLoggedIn","true");

  alert("Login Successful");
  localStorage.setItem("userId", res.data.user._id);
  navigate("/");

} catch (err) {
  alert(err.response?.data?.message || "Invalid Credentials");
}


};

return ( <div className="min-h-screen grid md:grid-cols-2">


  <div className="bg-[#F6EFE6] flex flex-col justify-center items-center px-12 relative">
    <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-600">
      <ArrowLeft size={18}/> Back to Home
    </Link>

    <div className="bg-white p-10 rounded-3xl shadow-md mb-10">
      <img src="/projectphoto.jpg" className="w-[450px]" />
    </div>

    <h1 className="text-4xl font-bold text-center mb-4">
      One Platform, Two Ways to Give
    </h1>
  </div>

  <div className="flex flex-col justify-center px-20">

    <div className="bg-orange-100 w-16 h-16 flex items-center justify-center rounded-xl mb-6">
      <Heart className="text-orange-500"/>
    </div>

    <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>

    <div className="bg-gray-200 p-1 rounded-full flex mb-8 w-[320px]">
      <Link to="/login" className="flex-1 py-2 bg-white rounded-full shadow text-center">Login</Link>
      <Link to="/register" className="flex-1 py-2 text-gray-500 text-center">Register</Link>
    </div>

    <input
      type="email"
      placeholder="Email"
      onChange={(e)=>setEmail(e.target.value)}
      className="border p-3 rounded-xl mb-4"
    />

    <div className="relative mb-6">
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        className="border p-3 rounded-xl w-full"
      />

      <div className="absolute right-4 top-3 cursor-pointer" onClick={()=>setShowPassword(!showPassword)}>
        {showPassword ? <EyeOff/> : <Eye/>}
      </div>
    </div>

    <button
      onClick={handleLogin}
      className="bg-orange-500 text-white py-3 rounded-xl text-lg font-semibold"
    >
      Sign In →
    </button>

  </div>
</div>


);
}