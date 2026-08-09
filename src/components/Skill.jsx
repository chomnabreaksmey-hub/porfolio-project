import React from 'react'

const Skill = () => {
  return (
    <section id="skills" className="pt-20">
      <div className="max-w-7xl mx-auto text-center py-20 px-5"> 
        <h2 className="font-bold text-4xl">Skills</h2>
        <div className="flex gap-4 flex-wrap justify-center mt-8 text-gray-600">
           <button className="shadow-xl border border-pink-500  text-pink-500 py-3 px-6  rounded-lg  hover:bg-pink-500 hover:text-white">HTML</button>
        <button className="shadow-xl border border-pink-500  text-pink-500 py-3 px-6  rounded-lg  hover:bg-pink-500 hover:text-white">CSS</button>
         <button className="shadow-xl border border-pink-500  text-pink-500 py-3 px-6  rounded-lg  hover:bg-pink-500 hover:text-white">Javascript</button>
        <button className="shadow-xl border border-pink-500  text-pink-500 py-3 px-6  rounded-lg  hover:bg-pink-500 hover:text-white">Bootstrap</button>
     
        <button className="shadow-xl border border-pink-500  text-pink-500 py-3 px-6  rounded-lg  hover:bg-pink-500 hover:text-white">React</button>
        <button className="shadow-xl border border-pink-500  text-pink-500 py-3 px-6  rounded-lg hover:bg-pink-500 hover:text-white">Tailwind</button>

        </div>
       
      
    </div>
    <hr />

    </section>
    
  )
}

export default Skill
