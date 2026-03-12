
import  { useState } from "react";

 const searchBar = ({ fetchWeather }) => {
 const [city, setCity] = useState("");

 const handleSubmit = (e) => {
  e.preventDefault();
  if (city.trim()) {
    fetchWeather(city);
    setCity('');
   }
 };

  return (
    <form className='flex' onSubmit={handleSubmit}>
      <input
       type="text"
       placeholder='Enter City Name' 
       value={city}
       onChange={(e) => setCity(e.target.value)}
       className='flex-1 p-2 border border-gray-300 rounded-l-lg outline-none border-r-0'
        
        />
           
           <button className=" bg-amber-100 text-gray-500 font-size-500  p-2 px-4 rounded-r-lg cursor-pointer hover:bg-amber-200" 

           type='submit'>
              Search
           </button>
    </form>
  );
};

export default searchBar;
