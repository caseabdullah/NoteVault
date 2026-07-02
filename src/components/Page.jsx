import React, { useState } from 'react'
import Top from './Top'
import Center from './Center'
import Bottom from './Bottom'
import Input from './input'

const Page = () => {
  const [form, setform] = useState(false);
  const [note, setnote] = useState([]);
  const [edit, setedit] = useState(null);

  const editnote=(index)=>{
    setedit(index);
  }
  
  const addnote=(title,task)=>{ 
    if(edit!=null){
      setnote(prev =>
        prev.map((item, i) =>
          i === edit ? { title, task } : item))
      setedit(null);
    }  
    else{
      setnote(prev=>[...prev,{title,task}]);
    }
  }

   const deletenote = () => {
    if (edit != null) {
      setnote(prev => prev.filter((_, i) => i !== edit));
      setedit(null);
    }
    setform(false);
  }
  return (
    <div>
        <Top />
        <Center note={note} show={setform} editnote={editnote}/>
        <Bottom show={setform}/>
        {form&&(
        <Input 
        show={setform}
        addnote={addnote}
        editdata={edit!==null?note[edit]:null}
        deletenote={deletenote}
        />
        )}        
    </div>
   
    
  )
}

export default Page