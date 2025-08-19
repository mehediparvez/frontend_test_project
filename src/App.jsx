import React from "react"
import Component1 from './Final_Component/Component1.jsx'

function App() {

  return (
    <div className='bg-[#FEEDBC]'>
      <div className="navbar pt-[30px]">
        <div className="mx-auto rectangular w-[85.2%] h-[65px] bg-[#FFFFFF] rounded-[5000px]"></div>
      </div>
      <div className="flex text-block px-5">
          <Component1/>
          <div className="image">
            <img src="../public/DrawKit Vector Illustration-1.png" alt="" />
          </div>
      </div>
      <div className="relative w-full">
        {/* First SVG */}
        <svg className="w-full h-[120vh] block" viewBox="0 0 1878 2133" preserveAspectRatio="none">
          <path d="M-23.9973 409.47L1901 0V1724L-24 2133L-23.9973 409.47Z" fill="#262626"/>
        </svg>

        {/* Second SVG overlapping */}
        <svg className="w-full h-[120vh] absolute top-[70%] left-0 block" viewBox="0 0 1878 1722" preserveAspectRatio="none">
          <path d="M-23.9973 409.47L1901 0V1313L-24 1722L-23.9973 409.47Z" fill="#F9B800"/>
        </svg>
      </div>




      <div className="h-[1200px]">

      </div>
    </div>
  )
}

export default App
