import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function BloodGuidelines() {

  const [openIndex,setOpenIndex] = useState(null);

  const toggle = (index)=>{
    if(openIndex === index){
      setOpenIndex(null);
    }else{
      setOpenIndex(index);
    }
  };

  const faqs = [
    {
      q:"Who can donate blood?",
      a:"Most people can give blood if they are in good health. Basic requirements: You are fit and healthy, weigh over 50kg, and are aged between 17 and 66 (or up to 70 if you have donated before)."
    },
    {
      q:"How long does it take?",
      a:"The actual donation takes about 8–10 minutes. However, the full process including registration, health check, and recovery usually takes about 45 minutes to an hour."
    },
    {
      q:"Can I donate if I have a tattoo?",
      a:"Yes, but you usually have to wait 3 to 6 months after getting a tattoo or piercing before you can donate blood depending on local safety regulations."
    }
  ];

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <Link to="/blood">
          <button className="mb-6 text-gray-700 cursor-pointer">
            ← Back to Blood Donation
          </button>
        </Link>

        <h1 className="text-4xl font-bold text-center text-red-800">
          Donor Guidelines
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-10">
          Everything you need to know before donating blood.
        </p>

        
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-green-700 mb-2">
              ✔ Eligible
            </h3>
            <p className="text-gray-600">
              Age 18-65, weight over 50kg, and in good general health.
            </p>
          </div>

          <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-red-700 mb-2">
              ⚠ Wait Period
            </h3>
            <p className="text-gray-600">
              3 months gap between donations for full recovery.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">
              ℹ Stay Hydrated
            </h3>
            <p className="text-gray-600">
              Drink plenty of water and have a light meal before.
            </p>
          </div>

        </div>

        
        <div className="bg-white shadow-md rounded-xl p-8">

          <h2 className="text-xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          {faqs.map((item,index)=>(
            <div key={index} className="border-b py-4">

              <div
                onClick={()=>toggle(index)}
                className="flex justify-between cursor-pointer font-medium"
              >
                <span>{item.q}</span>
                <span>{openIndex===index ? "⌃" : "⌄"}</span>
              </div>

              {openIndex===index && (
                <p className="text-gray-600 mt-3">
                  {item.a}
                </p>
              )}

            </div>
          ))}

        </div>

        <p className="text-center text-gray-500 mt-10">
          © 2026 Smart Donation System. Helping communities thrive.
        </p>

      </div>
    </>
  );
}

export default BloodGuidelines;