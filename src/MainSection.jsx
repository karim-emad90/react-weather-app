import sunnyImg from './assets/Sunny.png'
import drizzle from './assets/weather-condition/Drizzle.png'
import fog from './assets/weather-condition/Fog.png'
import partlyCloudy from './assets/weather-condition/Partly Cloudy.png'
import rain from './assets/weather-condition/Rain.png'
import snow from './assets/weather-condition/Snow.png'
import sunny from './assets/weather-condition/clear-sun.png'
import thunderStorms from './assets/weather-condition/Thunderstorms.png'
import { IoIosArrowDown } from "react-icons/io";
import overCast from './assets/weather-condition/Overcast.png'

export default function MainSection(){
    let degreeDivStyle = 'degreeDiscreption w-100% lg:w-[182px] h-[118px] bg-[#3C3B5E]  rounded-xl flex flex-col gap-[24px] p-5 text-[#FFFFFF]'
    let singleDayStyle = 'weekDay bg-[#3C3B5E] w-[100%]  lg:w-[100.57px] h-[165px] flex flex-col gap-4 items-center py-4 px-2.5 rounded-xl'
    let dayTimeStyle = 'dayTime w-[80%] self-center h-[60px]  bg-[#3C3B5E] rounded-lg flex items-center justify-between px-3'
    return (
    
        
        <main className="w-full  h-full px-4 lg:px-28  flex flex-col lg:flex-row gap-8">
            <section className="leftPart w-full lg:w-[800px] h-full flex flex-col gap-8">
                <div className="upper  w-[100%] bg-[url(./assets/Noise.png)] bg-cover px-4 rounded-2xl flex flex-col items-center justify-center gap-4 lg:justify-between lg:items-center">
                    <section className="country w-full items-center lg:w-[450px] h-[68px] flex flex-col  gap-3">
                          <h4 className="w-[219px] h-[34px] text-[#FFFFFF] text-[28px] font-bold">Berlin, Germany</h4>
                          <p className="w-[179px] h-[22px] text-[#FFFFFF] text-[18px] font-medium">Tuesday, Aug 5, 2025</p>
                    </section>

                    <section className="degree w-full lg:w-[292px] h-[120px] flex gap-5 items-center">
                      <img src={sunnyImg} alt="" />
                      <p className='text-[#FFFFFF] text-[96px] font-semibold italic'>68°</p>
                    </section>
                </div>

                <div className="middle w-full h-full  lg:h-[118px] grid grid-cols-2 gap-4 lg:flex lg:gap-6">
                    
                   <div className={degreeDivStyle}>
                    <h5 className='text-[18px] font-medium'>Feels Like</h5>
                    <p className='text-[32px] font-light'>64°</p>
                   </div>
                   <div className={degreeDivStyle}>
                    <h5 className='text-[18px] font-medium'>Humidity</h5>
                    <p className='text-[32px] font-light'>46%</p>
                   </div>
                   <div className={degreeDivStyle}>
                    <h5 className='text-[18px] font-medium'>Wind</h5>
                    <p className='text-[32px] font-light'>9 mph</p>
                   </div>
                   <div className={degreeDivStyle}>
                    <h5 className='text-[18px] font-medium'>Precipitation</h5>
                    <p className='text-[32px] font-light'>0 in</p>
                   </div>
                </div>

                <div className="lower w-[100%] lg:w-full h-full lg:h-[209px] flex flex-col gap-5 text-[#FFFFFF]">
                    <h4 className='text-[20px] font-semibold'>Daily forecast</h4>
                    <div className="weatherCondition grid grid-cols-3 gap-2 w-full lg:flex lg:gap-4">
                        <div className={singleDayStyle}>
                            <h5>Tue</h5>
                            <img src={rain} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>68°</span>57°</p>
                        </div>
                        <div className={singleDayStyle}>
                            <h5>Wed</h5>
                            <img src={drizzle} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>70°</span>59°</p>
                        </div>
                        <div className={singleDayStyle}>
                            <h5>Thu</h5>
                            <img src={sunny} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>75°</span>57°</p>
                        </div>
                        <div className={singleDayStyle}>
                            <h5>Fri</h5>
                            <img src={partlyCloudy} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>77°</span>55°</p>
                        </div>
                        <div className={singleDayStyle}>
                            <h5>Sat</h5>
                            <img src={thunderStorms} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>70°</span>59°</p>
                        </div>
                        <div className={singleDayStyle}>
                            <h5>Sun</h5>
                            <img src={snow} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>77°</span>61°</p>
                        </div>
                        <div className={singleDayStyle}>
                            <h5>Mon</h5>
                            <img src={fog} alt="" />
                            <p className='w-full flex gap-[30.57px]'><span className='font-medium'>75°</span>59°</p>
                        </div>
                    </div>

                </div>
            </section>

            <section className="rightPart text-[#FFFFFF] w-full lg:w-[384px] h-full   bg-[#262540] flex flex-col items-center gap-7 lg:gap-4 p-7 rounded-[20px]">
              <div className="upper w-full lg:w-[336px] h-[37px] flex gap-[67px] justify-center">
                <h4 className='w-[50%] lg:w-[149px] text-[20px] font-semibold'>Hourly forecast</h4>
                <button className=' w-[50%] lg:w-[120px] h-full text-[14px] lg:text-[16px] font-medium bg-[#3C3B5E] rounded-lg flex gap-3 justify-center items-center'>
                    Tuesday
                    <IoIosArrowDown />
                </button>
              </div>

              <div className="lower w-[336px]  flex flex-col gap-4">
                <div className={dayTimeStyle}>
                      <div className="timePeriod  flex items-center gap-2">
                         <img src={overCast} alt="" />
                         <p>3 PM</p>
                      </div>

                      <div className="degree">
                           68°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={partlyCloudy} alt="" className='w-10' />
                         <p>4 PM</p>
                      </div>

                      <div className="degree">
                           68°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={sunny} alt=""  className='w-10'/>
                         <p>5 PM</p>
                      </div>

                      <div className="degree">
                           68°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={overCast} alt="" />
                         <p>6 PM</p>
                      </div>

                      <div className="degree">
                           66°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={snow} alt="" className='w-10' />
                         <p>7 PM</p>
                      </div>

                      <div className="degree">
                           66°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={fog} alt="" className='w-10'/>
                         <p>8 PM</p>
                      </div>

                      <div className="degree">
                           64°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={snow} alt="" className='w-10' />
                         <p>9 PM</p>
                      </div>

                      <div className="degree">
                           63°
                      </div>
                </div>
                <div className={dayTimeStyle}>
                      <div className="timePeriod flex items-center gap-2">
                         <img src={overCast} alt="" />
                         <p>10 PM</p>
                      </div>

                      <div className="degree">
                           63°
                      </div>
                </div>
                
              </div>
            </section>
        

        </main>

        
    )
}