import { UtensilsCrossed, MapPin, Clock, Phone, Package } from "lucide-react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Food() {

  const [foods, setFoods] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/food/all"
      );
      setFoods(res.data);
    } catch (err) {
      alert("Error loading foods");
    }
  };

  const requestFood = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/food/request/${id}`, {
        userId: userId
      });

      alert("Request Sent");

     
      setFoods(prevFoods =>
        prevFoods.map(food =>
          food._id === id
            ? { ...food, status: "requested", requestedBy: userId }
            : food
        )
      );

    } catch (err) {
      console.log(err);
      alert("Error requesting food ❌");
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen px-6 py-10">

       
        <div className="max-w-6xl mx-auto bg-yellow-50 border rounded-2xl p-6 flex gap-4 mb-10">
          <div className="bg-yellow-200 p-3 rounded-xl">
            <UtensilsCrossed className="text-orange-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-orange-700">
              Food Donation Network
            </h1>
            <p className="text-gray-600">
              Connect surplus food with those who need it most.
            </p>
          </div>
        </div>

       
        <div className="flex justify-center mb-10">
          <div className="bg-yellow-100 rounded-full p-1 flex gap-2">

            <button className="bg-orange-500 text-white px-8 py-2 rounded-full font-semibold">
              Find Food
            </button>

            <Link to="/donatefood">
              <button className="px-8 py-2 rounded-full text-gray-600 font-semibold">
                Donate Food
              </button>
            </Link>

          </div>
        </div>

        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {foods.map(food => {

            const isOwner = String(food.requestedBy) === String(userId);

            return (
              <div key={food._id}
                className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-orange-500">

                <div className="flex justify-between mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    food.status === "requested"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}>
                    {food.status?.toUpperCase()}
                  </span>
                </div>

                <h2 className="text-xl font-bold mb-4">
                  {food.description}
                </h2>

                <div className="space-y-3 text-gray-600 text-sm">

                  <div className="flex gap-2">
                    <Package size={16}/>
                    <span>For {food.quantity} people</span>
                  </div>

                  <div className="flex gap-2">
                    <MapPin size={16}/>
                    <span>{food.location}</span>
                  </div>

                  <div className="flex gap-2">
                    <Clock size={16}/>
                    <span>Prep {food.preparedTime}</span>
                    <span className="text-red-500">Exp {food.expiryTime}</span>
                  </div>

                  {food.status === "requested" && (
                    <div className="flex gap-2">
                      <Phone size={16}/>
                      <span>{food.phone}</span>
                    </div>
                  )}

                </div>

               
                {food.status === "available" && (
                  <button
                    onClick={() => requestFood(food._id)}
                    className="mt-4 bg-orange-500 text-white px-4 py-2 rounded"
                  >
                    Request Food
                  </button>
                )}

               

               
{food.status === "requested" && isOwner && (
  <p className="mt-4 text-green-600 font-semibold">
    The food is already requested
  </p>
)}

{/* When SOMEONE ELSE requested */}
{food.status === "requested" && !isOwner && (
  <button disabled className="mt-4 bg-gray-400 text-white px-4 py-2 rounded">
    Already Requested
  </button>
)}

              </div>
            );
          })}

        </div>

      </div>
    </>
  );
}