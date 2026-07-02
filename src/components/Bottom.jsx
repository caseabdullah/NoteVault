import { FilePlusCorner } from 'lucide-react'
import React from 'react'

const Bottom = ({show}) => {
  return (
    <div className="fixed bottom-0 left-0 w-full h-[15vh] flex justify-end items-center px-10 z-50">
      <div
        onClick={() =>{
          console.log("Clikced")
          show(true);
        }}
        className="transition active:scale-70 icon p-4 rounded-full cursor-pointer"
      >
        <FilePlusCorner size={35} color="white" />
      </div>
    </div>
  );
};

export default Bottom