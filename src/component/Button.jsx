import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Button({ label, color }) {
  return (
    <button className={`flex items-center justify-between gap-4 py-[22px] px-[50px] bg-[${color}] rounded-[5000px]`}>
        <p className="font-[Segoe_UI] text-[16px] font-[700]">{label}</p>
        <FontAwesomeIcon icon={faArrowRight} />
    </button>
  );
}

export default Button;
