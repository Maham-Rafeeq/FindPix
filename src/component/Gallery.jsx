import React from 'react'
import { useState,useEffect  } from 'react';

 const Gallery = () => {
  let [allimage, setallimage] = useState([]);
  let [inputvalue,setinputvalue] = useState('');
  let [find,setfind] = useState('pink');
  useEffect(()=>{
    let fetchgallery = async ()=>{
    const response = await fetch(`https://pixabay.com/api/?key=55576219-7ec4ff10ebb878c83b8100d50&q=${find}&image_type=photo&pretty=true`)
    const data = await response.json();
    // console.log(data.hits);
if(data.hits.length===0){
    alert("Can,t find image of giving keyword... try another word")
    setfind('flower')
}
else{
    setallimage(data.hits)    
    // console.log(allimage);
}
}
fetchgallery()

},[find]);

  return<>
 <div className="w-full px-4 py-6">
  
  <div className="flex flex-col md:flex-row items-center justify-between gap-4  mx-auto">
    
    {/* Title */}
    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
    FindPix
    </h1>

    {/* Input + Button */}
    <div className="flex w-full md:w-auto items-center gap-3">
      
      <input
        type="text"
        placeholder="Type what you want..."
        onChange={(e) => setinputvalue(e.target.value)}
        className="w-full md:w-96 border border-gray-300 rounded-full py-2 px-5 text-sm lg:text-2xl focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <button
        onClick={() => setfind(inputvalue) }
        className="bg-amber-400 hover:bg-amber-500 text-white px-6 py-2 rounded-full text-lg transition duration-300"
      >
        Search
      </button>

    </div>

  </div>

</div>
 <div className="w-full p-4">
  <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    
    {allimage.map((value) => (
      <li key={value.id} className="w-full">
        <img
          src={value.largeImageURL}
          alt="gallery"
          className="w-full h-60 object-cover rounded-xl shadow-md hover:scale-105 transition duration-300"
        />
      </li>
    ))}

  </ul>
</div>
 </>
 }
export default Gallery;
