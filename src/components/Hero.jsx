import React from 'react'
import profile from "../assets/profile.jpg"

const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-amber-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center py-20 px-6 gap-10">
         <div className="max-w-xl text-center md:text-left">
          <div>
            <h1 className="font-bold text-4xl md:text-5xl leading-tight typewriter">Hi, I'm Chomnab Reaksmey</h1>
        <h2 className="text-2xl md:text-4xl text-gray-700 mt-4">Computer Science Student & Junior Frontend Developer</h2>
        <p className="text-gray-500 mt-5 leading-relaxed">Creating clean, responsive, and user-friendly websites using modern web technologies. </p>
            
          </div>
        
        <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
          <a href="#projects"className="bg-black text-white px-6 py-3 rounded-lg hover:bg-pink-500 hover:shadow-lg hover:-translate-y-1 transition">View Project</a>
          <a href="#contact"className="bg-black text-white px-6 py-3 rounded-lg hover:bg-pink-500 hover:shadow-lg hover:-translate-y-1 transition">Contact</a>
         
      
   
        </div>
        </div>
        <div className="">
          <img src={profile} alt="Chomnab Reaksmey" className="w-64 h-64 md:w-80 md:h-80 border-2 border-black object-cover hover:scale-105 transition " />

        </div>


      </div>
      <hr />
      

    </section>
   
  )
}

export default Hero
