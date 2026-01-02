import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="mycontainer flex justify-around items-center px-4 py-5 h-14">
        <div className="logo font-bold text-2xl ">
          <span className='text-green-500'>&lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
        </div>
       
        <button className='text-white bg-green-500 my-5 rounded-full flex gap-2 justify-between items-center ring-white ring-1'>
          <img className='w-10 p-1' src="icons/github.png" alt="" />
         <span className='font-bold px-2 '>Github</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar
