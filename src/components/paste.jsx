import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removePaste } from '../redux/slice-redux-paste';
import toast from 'react-hot-toast';

const Paste = () => {
  const pastes= useSelector((state) => state.paste.pastes);
  console.log(pastes)
  const [searchTern,setSearchTern]= useState('');
  const dispatch = useDispatch();
  const fillterData= 
  pastes.filter(
  (paste) => paste.title.
  toLowerCase().includes(searchTern.toLowerCase()));
  
  // functions 
  function handleRemove(pasteID){
    dispatch(removePaste(pasteID));
  }


  return (
    <div>
      <input type="search"
      className='p-2 rounded-2xl min-w-[600px] mt-5 bg-black'
      placeholder='Search Here'
      value={searchTern}
      onChange={(e) => setSearchTern(e.target.value)}/>
      <div className='flex flex-col gap-5'>
        {fillterData.length > 0 && 
        fillterData.map(
          (paste) => {
              return ( 
                  <div className='border mt-5' key={paste?._id}>
                   <div>{paste.title}</div>
                   <div>{paste.content}</div>
                   <div className='flex flex-row place-content-evenly m-5'>
                    <button><a href={`./?pasteID=${paste?._id}`}>Edit</a></button>
                    <button><a href={`./paste/${paste?._id}`}>View</a></button>
                    <button onClick={()=>handleRemove(paste?._id)}>Delete</button>
                    <button onClick={()=> { navigator.clipboard.writeText
                    (paste?.content) 
                    toast.success("Copied")
                    }}>Copy</button>
                    
                    
                    <button>Share</button>
                   </div>
                   <div>{paste.createdAt}</div>
                   
                  </div> 
                 )
                }
              )
        
        }
        </div>
        <div>
          Nafisa Qamar</div> 
    </div>
    
  )
}

export default Paste