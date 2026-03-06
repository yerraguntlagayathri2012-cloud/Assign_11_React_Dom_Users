import React from "react";
import   {UsersList}  from "../data/UsersList";
function Home() {
  return (
<div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex items-start sm:items-center justify-center p-4 sm:p-6 lg:p-10">

        
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"> 
     <h1 className="text-blue-800 text-6xl text-bold text-center p-10">Welcome to the users page</h1>
     <img className="w-1/4 h-1/4 mx-auto" src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="users" />
     <p className="text-lg text-gray-600 text-center p-4">
      This is the home page of our user details application. Here you can find a list of users along with their details such as name, email, role, and joined date.
       Click on the "Users" link in the navigation bar to view the complete list of users and their information.
      </p>
      </ div>
    </div>
  );
}

export default Home;
