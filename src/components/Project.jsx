import React from 'react'

const Project = () => {
  return (
    <section id="projects" className="pt-20">
          <div className="max-w-7xl mx-auto py-20 px-5">
        <h2 className="text-center font-bold text-4xl">Projects</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <div className="border-2  h-58 rounded-lg  py-6 px-6 mt-8 hover:shadow-lg hover:-translate-y-1 transition">
          <h3 className="font-bold text-2xl mt-2">Project Aceleda</h3>
          <p className="mb-7 mt-4">A banking website interface built with HTML and CSS.</p>
          <a href="/aceleda/aceleda.htm" target="_blank" className="border bg-black text-white py-3 px-6 hover:bg-pink-500 rounded-lg">View</a>



        </div>
         <div className="border-2  h-58 rounded-lg py-6 px-6 mt-8 hover:shadow-lg hover:-translate-y-1 transition">
          <h3 className="font-bold text-2xl mt-2">Project Zando</h3>
          <p className="mb-7 mt-4">An e-commerce website interface built with HTML and CSS.</p>
          <a href="/zando/index.htm" target="_blank" className="border bg-black text-white py-3 px-6 hover:bg-pink-500 rounded-lg ">View</a>



        </div>

        </div>
        
       
       

        

      
    </div>
    <hr />

    </section>

  )
}

export default Project
