import { AlertTriangle, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function ConfirmFood() {

  const navigate = useNavigate();

  const handleConfirm=()=>{
    const id = localStorage.getItem("foodId");
    const foods = JSON.parse(localStorage.getItem("foods")) || [];

    const updated = foods.map(food=>{
      if(food.id==id){
        return {...food,status:"requested"};
      }
      return food;
    });

    localStorage.setItem("foods",JSON.stringify(updated));
    navigate("/food");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-[420px] rounded-2xl shadow-xl p-6">

        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="text-orange-500" />
          <h2 className="text-lg font-semibold">Confirm Request</h2>
        </div>

        <p className="text-gray-500 text-sm mb-6">
          Are you sure you want to request this food item?
        </p>

        <div className="flex justify-end gap-4">
          <Link to="/food">
            <button className="px-4 py-2 text-gray-500">Cancel</button>
          </Link>

          <button onClick={handleConfirm}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg">
            Confirm Request
          </button>
        </div>

      </div>
    </div>
  );
}