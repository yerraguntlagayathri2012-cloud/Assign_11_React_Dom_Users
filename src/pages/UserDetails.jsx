import React, { useEffect, useState } from 'react'
import { useParams ,Link } from 'react-router-dom'
import { UsersList } from "../data/UsersList";

function UserDetails() {
  const { id } = useParams();
   
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const found = UsersList.find((user) => user.id === parseInt(id));
    setUserDetails(found);
  }, [id]);

  useEffect(() => {
    if (userDetails) {
       
    }
  }, [userDetails]);

  if (!userDetails) return <p className="text-center mt-10">User not found.</p>;

  return (

<div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex items-start sm:items-center justify-center p-4 sm:p-6 lg:p-10">

        
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"> 
         <Link to="/Users" className='mb-6 bg-gray-800 text-white px-4 py-2 rounded-lg'>Go Back</Link>

  <h1 className="text-4xl font-bold text-center mb-10">User Details</h1>
    {/* <div className="min-h-screen align-center bg-gray-100 p-4">


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mx-50"> */}
        <div className="bg-white rounded-2xl shadow-lg p-5 flex flex-col">
          <div className="h-52 flex items-center justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt=""
              className="h-48 object-contain"
            />
          </div>

          <div className="flex justify-between items-center mt-4">
            <h2 className="text-lg font-semibold line-clamp-1">
              {userDetails.name}
            </h2>
            <span className="text-blue-600 font-bold">{userDetails.email}</span> 
          </div>

          <p className="text-gray-600 text-sm mt-3">{userDetails.role}</p>
          <p className="text-gray-600 text-sm mt-3">{userDetails.joined}</p>
        </div>
      </div>
    </div>
  );
}

export default UserDetails