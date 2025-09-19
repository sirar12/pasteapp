import React, { useState,useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { data, useSearchParams } from 'react-router'
import { addPaste, updatePaste } from '../redux/slice-redux-paste';

const Home = () => {
  const[title, settitle]= useState('');
  const [values,setvalues]=useState('');
  const [searchpara, setSearchpara]= useSearchParams();
  const pasteID= searchpara.get("pasteID")
  const dispatch= useDispatch();
  const allpastes=useSelector((state)=> state.paste.pastes);


  useEffect(() => {
      if(pasteID){
        const paste= allpastes.find((p) => p._id === pasteID);
        settitle(paste.title);
        setvalues(paste.content);
        

      } 
    }, [pasteID])

  function createPasteBtn(){
    const paste={
      title: title,
      content: values,
      _id:pasteID || Date.now().toString(36),
      createdAt:new Date().toISOString(),
    }

    if(pasteID){
      dispatch(updatePaste(paste));
    }else{
      dispatch(addPaste(paste));
    }
    ///after creation or updated
    settitle('')
    setvalues('')
    searchpara;

  }

  return (
    <div>
     <div>
       <input type="text"
      placeholder='Enter Title Here'
      value={title} 
      onChange={(e)=>settitle(e.target.value)}/>
      <button onClick={createPasteBtn}>
        {pasteID? "Updata Paste":"Create Paste"}
      </button>
     </div>
     <div>
      <textarea className='bg-gray-700 min-w-[500px] p-4 m-3' value={values} 
      placeholder='Enter Content here'
      onChange={(e)=>setvalues(e.target.value)}
      rows={20}></textarea>
     </div>

    </div>
  )
}

export default Home