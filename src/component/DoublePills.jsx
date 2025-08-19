import React from "react";
import Pills from "./Pills";

function DoublePills({text1, text2}) {
  return (
    <div className="double-pills flex gap-[10px] py-1">
      <Pills text={text1} />
      <Pills text={text2} />
    </div>
  );
}

export default DoublePills;
