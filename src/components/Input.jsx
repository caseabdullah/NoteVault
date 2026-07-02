import { Trash2 } from "lucide-react";
import React, { useRef } from "react";

const Input = ({show,addnote,editdata,deletenote}) => {
  const head=useRef(null);
  const task=useRef(null);
  

  const submithandler=(e)=>{
    e.preventDefault();
    if(head.current.value===""||task.current.value===""){
      return
    }
    addnote(head.current.value,task.current.value)
    show(false);
  }

    const delt = () => {
    if (editdata) {
      deletenote();
    }
     else {
      show(false);
    }
  }
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="relative bg-black w-110 h-100 p-5 rounded-lg shadow-xl">

        <div
          onClick={(index)=>{
            delt(index)
          }}
          className="transition active:scale-70 w-fit icon p-2 rounded-full cursor-pointer absolute right-[-6%] top-[-6%]"
        >
          <Trash2 size={30} />
        </div>

        <form
        onSubmit={(e)=>{
          submithandler(e)
        }}
          className="h-full flex flex-col gap-3"
        >
          <input
            defaultValue={editdata?editdata.title:""}
            autoFocus
            type="text"
            className="pl-4 p-2 rounded-md"
            placeholder="Enter Task Heading"
            ref={head}
            />

          <textarea
            defaultValue={editdata?editdata.task:""}
            className="pl-4 p-2 rounded-md h-full resize-none"
            placeholder="Enter Task Description"
            ref={task}
          />

          <button
            type="submit"
            className="transition active:scale-70 cursor-pointer sub py-3 text-xl rounded-md"
          >
            Noted....!
          </button>
        </form>
      </div>
    </div>
  );
};

export default Input;