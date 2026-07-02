import React from 'react'

const Center = ({show,note,editnote}) => {
  
  const edit=(index)=>{
    editnote(index)
    show(true);
  }

  return (
    <div className="grid grid-cols-3 gap-4 px-4">
      {note.map((item, index) => (
        <div
          key={index}
          onClick={() =>{
            edit(index);
          }}
          className="transition active:scale-95 cursor-pointer card p-4 rounded-md h-45 flex flex-col"
        >
          <h2 className="head text-xl font-bold line-clamp-1">
            {item.title}
          </h2>
          <p className="overflow-hidden line-clamp-5">
            {item.task}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Center;