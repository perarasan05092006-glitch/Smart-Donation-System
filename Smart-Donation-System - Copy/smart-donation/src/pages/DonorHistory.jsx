import { Link } from "react-router-dom";
import { HeartPulse, BookOpen, Plus, RotateCcw } from "lucide-react";
import Navbar from "../components/Navbar";

export default function DonorHistory() {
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

            <button className="bg-red-600 text-white px-6 py-3 rounded-xl">
              Register as Donor
            </button>
          </div>

        </div>

        
        <div className="flex justify-center mb-10">
          <div className="bg-red-100 rounded-full p-1 flex gap-2">

            <Link to="/blood" className="px-6 py-2 text-gray-600">
              Blood Requests
            </Link>

            <Link to="/donordirectory" className="px-6 py-2 text-gray-600">
              Donor Directory
            </Link>

            <button className="bg-red-600 text-white px-6 py-2 rounded-full">
              Donor History
            </button>

            <Link to="/requestblood" className="px-6 py-2 text-gray-600">
              Request Blood
            </Link>

          </div>
        </div>

        
        <div className="max-w-6xl mx-auto mb-6 flex items-center gap-2">
          <RotateCcw className="text-red-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Complete Donation Log
          </h2>
        </div>

        
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow overflow-hidden">

          
          <div className="grid grid-cols-5 bg-gray-100 px-6 py-3 text-gray-600 font-semibold text-sm">
            <span>Donor Name</span>
            <span>Blood Group</span>
            <span>Location</span>
            <span>Date</span>
            <span>Status</span>
          </div>

          
          <div className="grid grid-cols-5 px-6 py-4 items-center text-sm border-t">

            <span className="font-medium">
              Donated O+ Blood
            </span>

            <span className="text-red-600 font-bold">
              O+
            </span>

            <span className="text-gray-600">
              City Hospital
            </span>

            <span className="text-gray-600">
              1/25/2026
            </span>

            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full w-fit">
              Verified
            </span>

          </div>

        </div>

        
        <button className="fixed bottom-10 right-10 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700">
          <Plus />
        </button>

        
        <div className="text-center mt-20 text-gray-500">
          © 2026 Smart Donation System. Helping communities thrive.
        </div>

      </div>
    </>
  );
}