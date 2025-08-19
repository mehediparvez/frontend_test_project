import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

function Pills({ text }) {
  return (
    <div className="bg-white flex items-center justify-center gap-2 ps-[20px] pe-[40px] py-[14px] rounded-[5000px]">
      <img src="/public/icon.svg" alt="" />
      <p className="text-sm flex-shrink-0 font-[Segoe_UI] text-[20px]">{text}</p>
    </div>
  );
}

export default Pills;
