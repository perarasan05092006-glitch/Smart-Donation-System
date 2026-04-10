import { UtensilsCrossed, Heart, History } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
    <Navbar/>
    <div className="bg-gray-50 min-h-screen px-6 py-10">

      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          How would you like to help today?
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose a module below to start your donation journey. Your
          contribution can save lives and feed the hungry.
        </p>
      </div>

      
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">

        
        <div className="bg-white rounded-2xl shadow-md p-8 border border-yellow-200">

          <div className="bg-yellow-100 w-14 h-14 flex items-center justify-center rounded-xl mb-6">
            <UtensilsCrossed className="text-orange-500" />
          </div>

          <h2 className="text-2xl font-bold mb-4">
            Food Donation System
          </h2>

          <p className="text-gray-600 mb-6">
            Connect surplus food from hotels, events, and homes to those in need.
            Coordinate pickups and track deliveries in real-time.
          </p>

          <div className="mb-6">
            <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm">
              • 1 Active Listings
            </span>
          </div>

          
          <Link
            to="/food"
            className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Enter Food Module →
          </Link>

        </div>

        
        <div className="bg-white rounded-2xl shadow-md p-8 border border-red-200">

          <div className="bg-red-100 w-14 h-14 flex items-center justify-center rounded-xl mb-6">
            <Heart className="text-red-500" />
          </div>

          <h2 className="text-2xl font-bold mb-4">
            Blood Donation System
          </h2>

          <p className="text-gray-600 mb-6">
            A life-saving network connecting blood donors with patients in need.
            Register as a donor or request blood for emergencies.
          </p>

          <div className="mb-6">
            <span className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm">
              • 1 Critical Requests
            </span>
          </div>

          
          <Link
            to="/blood"
            className="block w-full text-center bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Enter Blood Module →
          </Link>

        </div>

      </div>

      
      <div className="max-w-6xl mx-auto mb-16">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <History className="text-orange-500" />
            Community Donation History
          </h2>

          <button className="border border-orange-300 text-orange-500 px-4 py-2 rounded-xl">
            View All History
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md">

          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <p className="font-semibold">
                10 Packed Meals to Westside Shelter
              </p>
              <p className="text-gray-500 text-sm">
                Jan 20, 2026
              </p>
            </div>

            <span className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-sm">
              Completed
            </span>
          </div>

          <div className="flex items-center justify-between p-6">
            <div>
              <p className="font-semibold">
                Donated O+ Blood at City Hospital
              </p>
              <p className="text-gray-500 text-sm">
                Jan 25, 2026
              </p>
            </div>

            <span className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-sm">
              Verified
            </span>
          </div>

        </div>

      </div>

      
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">

        <div className="bg-white shadow-md rounded-2xl p-6 text-center">
          <p className="text-gray-500 mb-2">Total Donors</p>
          <h2 className="text-3xl font-bold">1,240+</h2>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 text-center">
          <p className="text-gray-500 mb-2">Meals Served</p>
          <h2 className="text-3xl font-bold">58,000+</h2>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 text-center">
          <p className="text-gray-500 mb-2">Lives Saved</p>
          <h2 className="text-3xl font-bold">450+</h2>
        </div>

      </div>

      
      <div className="text-center text-gray-500 text-sm">
        © 2026 Smart Donation System. Helping communities thrive.
      </div>

    </div></>
  );
}