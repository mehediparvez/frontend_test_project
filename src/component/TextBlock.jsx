import React from "react";

function TextBlock({fontSize="2xl"}) {
  return (
    <div className={`text-block text-[${fontSize}]`}>
      <p className="bg-[#F9B800]">RISUS PRAESENT VULPUTATE.</p>
      <div>
        <p className="font-[Segoe_UI] text-5xl font-bold">Cursus Integer</p>
        <div className="font-[Segoe_UI] flex space-x-2 text-5xl font-bold">
            <p className="flex-shrink-0">Consequat </p>
            <div className="flex">
               <p className="flex-shrink-0"> Teistique</p>
               <div className="w-[5px] bg-black">

               </div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default TextBlock;
