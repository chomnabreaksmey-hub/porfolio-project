import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
         <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
      
            <h1 className="text-2xl font-bold text-pink-500">Reaksmey.dev</h1>
            <ul className="flex gap-8 font-medium">
                <li><a href="#home" className="px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition">Home</a></li>
          
                <li><a href="#about" className="px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition">About</a></li>
                <li><a href="#skills" className="px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition">Skills</a></li>
                <li><a href="#projects" className="px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition">Projects</a></li>
                <li><a href="#contact" className="px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition">Contact</a></li>
            </ul>
       
      
    </div> 

    </nav>
   
  )
}

export default Navbar
