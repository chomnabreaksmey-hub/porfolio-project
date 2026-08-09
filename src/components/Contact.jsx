import React from 'react'

const Contact = () => {
  return (
    <section id="contact" className="pt-20">
       <div className="max-w-7xl mx-auto py-20 px-5 text-center"> 
        <h2 className="font-bold text-4xl mb-8">Contact</h2>
        <div className="flex gap-4 justify-center flex-wrap">
        <a href="mailto:your@email.com"
    className="bg-pink-500 text-white rounded-lg px-6 py-3"
  >
    Email
  </a>

  <a
    href="https://github.com/chomnabreaksmey-hub" target="_blank" rel="noopener noreferrer"
    className="border border-pink-500 rounded-lg px-6 py-3 text-pink-500"
  >
    GitHub
  </a>

        </div>
        
      
    </div>
    </section>
   
  )
}

export default Contact
