import siteLogo from './assets/site-logo.png'
import { CiSettings } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosSearch } from "react-icons/io";
export default function SiteHeader(){
    return (
        <section className="weather-now w-full py-12 px-4  lg:px-28 flex-col gap-16">
      <div className="container ">
          <header className=' flex w-full  justify-between'>
        <section className="logo flex gap-2.5 items-center">
          <img src={siteLogo} alt="" className=' w-[27.9px] lg:w-[39.86px] h-7  lg:h-10'/>
          <h4 className=' w-[103px] lg:w-[147px] text-[15.4px] h-[26px] text-[#FFFFFF]'>Weather Now</h4>
        </section>
        <section className="units">
          <button className='bg-[#262540] text-[#FFFFFF] text-[14px] flex items-center justify-center gap-1.5 w-[89px] lg:w-[119px] h-[33px] lg:h-[43px] rounded-lg'>
            <CiSettings className='w-4' />
             Units
             <IoIosArrowDown className='w-3 h-[18px]' />

          </button>
          </section>
           </header>

      </div>

      <div className="skyCondition w-full flex justify-center">
          <p className=' w-full lg:h-[186px] lg:w-[731px] text-[#FFFFFF] text-[52px] font[700] text-center mb-12 mt-12  '>How’s the sky looking today?</p>

          
      </div>
      <div className="search-place w-full lg:w-[656px]  flex flex-col gap-3 lg:gap-0 self-center lg:flex-row justify-between ">
            <div className="searchInput w-full lg:w-[526px] flex items-center lg:gap-4 text-[#D4D3D9] ">
             <IoIosSearch className='text-[30px] lg:text-[25px] font-normal relative left-[50px]  lg:left-[60px]' />
             <input type="text" placeholder='Search for a place...' className='bg-[#262540] w-full lg:w-[526px] h-14 pl-[60px] text-[20px] font-medium rounded-xl' />
            </div>

            <button className='bg-[#4658D9] text-[#FFFFFF] self-center ml-[25px] w-full lg:w-[114px] h-16 lg:h-14 rounded-xl text-[20px] font-medium '>Search</button>
            
          </div>
      
           </section>
    );
}