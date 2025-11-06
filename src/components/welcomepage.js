import React from "react";


export default function Welcome() {
  return (
    <div class="h-screen w-full bg-gradient-to-r from-blue-500 via-pink-500 to-yellow-500 flex flex-col justify-center items-center">
      <h1 className="font-serif text-yellow-950 font-extrabold text-6xl pb-5 mt-0"> Welcome to School ERP!</h1>
      <div class='relative flex w-3/6  h-4/6 rounded-xl overflow-hidden'>

        <div className="grid grid-rows-4 gap-2 p-8 w-3/4 h-full bg-yellow-200 ">
          <div className="flex ml-10 w-80 h-20 bg-slate-50 p-2 rounded-xl shadow-lg shadow-red-400  align-middle">
            <img src="https://image.pngaaa.com/311/5315311-middle.png" className="size-16 " />
            <h1 className="font-bold from-neutral-800 text-2xl pl-4 pt-3 "> Admin </h1>
            <button className="bg-yellow-950 text-white h-9 w-20 rounded-full text-lg mr-6 m-auto font-bold hover:bg-yellow-300 hover:text-yellow-950 transition duration-300">Login</button>
          </div>
          <div className="flex ml-10 w-80 h-20 bg-slate-50 p-2 rounded-xl shadow-lg shadow-red-400  align-middle">
            <img src="https://www.kindpng.com/picc/m/475-4750530_teacher-clipart-black-and-white-icon-hd-png.png" className="size-16 pl-2" />
            <h1 className="font-bold from-neutral-800 text-2xl pl-4 pt-3 "> Teacher </h1>
            <button className="bg-yellow-950 text-white h-9 w-20 rounded-full text-lg mr-6 m-auto font-bold  hover:bg-yellow-300 hover:text-yellow-950 transition duration-300">Login</button>
          </div>
          <div className="flex ml-10 w-80 h-20 bg-slate-50 p-2 rounded-xl shadow-lg shadow-red-400  align-middle">
            <img src="https://icon-library.com/images/staff-icon-png/staff-icon-png-19.jpg" className="size-16 " />
            <h1 className="font-bold from-neutral-800 text-2xl pl-4 pt-3 "> Staff</h1>
            <button className="bg-yellow-950 text-white h-9 w-20 rounded-full text-lg mr-6 m-auto font-bold  hover:bg-yellow-300 hover:text-yellow-950 transition duration-300">Login</button>
          </div>
          <div className="flex ml-10 w-80 h-20 bg-slate-50 p-2 rounded-xl shadow-lg shadow-red-400 align-middle">
            <img src="https://pngset.com/images/los-angeles-county-dcfs-logo-hand-light-holding-hands-graphics-transparent-png-594862.png" className="size-16 " />
            <h1 className="font-bold from-neutral-800 text-2xl pl-4 pt-3 "> Parent </h1>
            <button className="bg-yellow-950 text-white h-9 w-20 rounded-full text-lg mr-6 m-auto font-bold  hover:bg-yellow-300 hover:text-yellow-950 transition duration-300">Login</button>
          </div>

        </div>
        <div class='w-2/4 h-full '>
          <img src="https://img.freepik.com/premium-vector/school-children-front-school-building_160606-16.jpg?w=2000" className="w-full h-full object-cover" />

        </div>
      </div>
    </div>
  );
}