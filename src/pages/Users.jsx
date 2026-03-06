import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { UsersList } from "../data/UsersList";
function Users() {
    const navigate = useNavigate();
 

  return (

 <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex items-start sm:items-center justify-center p-4 sm:p-6 lg:p-10">

        
      {/* <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">  */}


    <div className="min-h-screen bg-gray-100   p-4">
      <h1 className="text-4xl font-bold text-center mb-10"> Users</h1>

      <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mx-50">
        {UsersList.map((data) => (
          <div
            key={data.id}
            className="bg-white rounded-2xl shadow-lg p-5 flex flex-col"
          >
            <div className="h-52 flex items-center justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt=""
                className="h-48 object-contain"
              />
            </div>

            <div className="flex justify-between items-center mt-4">
              <h2 className="text-lg font-semibold line-clamp-1">
                {data.name}
              </h2>
              <span className="text-blue-600 font-bold">${data.email}</span>
            </div>

            <p className="text-gray-600 text-sm mt-3 line-clamp-4">
              {data.role}
            </p>
            <p className="text-gray-600 text-sm mt-3 line-clamp-4">
              {data.joined}
            </p>
            <button
              onClick={() => navigate(`/Users/${data.id}`)}
              className="mt-4 bg-indigo-600 text-white py-2 rounded-lg cursor-pointer"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
 </div>
  );
}

export default Users
