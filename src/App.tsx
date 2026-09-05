import idcover from './components/images/idcover.png'
import './App.css'
import GlareHover from './components/ui/GlareHover'
import TextType from './components/ui/TextType'
import PageWrapper from './components/pwrapper'

function App() {
  

  return (
    <>
      <PageWrapper>
      <div className="container ">
        <div className="navbar flex h-21 mx-auto px-4 w-full  justify-between items-center">
        <div className="webtitle">
          <h1 className=" text-3xl font-bold text-">.Eclectic nails</h1> 
        </div>
        <div className="navigation">
          <ul className="flex p-4 space-x-4 ">
            <li className="p-4">Home</li>
            <li className="p-4">About</li>
            <li className="p-4">Contact</li>
          </ul>       
        </div>
      </div>      
              
                  <div className="page-content flex justify-center items-center ">
                    
                      <GlareHover>
                        <div className='card bg-[#DD9AC2] rounded-lg shadow-md flex items-center justify-center'>
                          <img className='w-50 h-50 ' src={idcover} alt="" />
                          <div className="cardtext flex-col items-center">
                            <h1 className='text-2xl  text-white underline'>ECLECTIC nails </h1>
                            <p className=' text-center  p-2 m-4 mr-10 text-[#ffffff] whitespace-nowrap'>your nails your canvas</p>
                          </div>
                            {/* <div className="col-span-1 row-span-1 flex  w-10  h-10 items-center justify-center p-7 mr-16 ">
                              <CircularText
                                text=" your nails, your canvas*"
                                onHover="speedUp"
                                spinDuration={20}
                                className="custom-class"
                              ></CircularText>
                            </div> */}
                        
                        </div>
                      </GlareHover>
                  
        
                    <GlareHover>
                      <div className='card bg-[#82667F] rounded-lg shadow-md flex flex-col items-center justify-center '>
                        <h2 className=' flex justify-center items-center text-2xl font-bold m-4 text-[white]'>About</h2>
                        <div className='tsuki flex justify-center p-4 m-4 text-[#ffffff]'>
                          
                        <TextType 
                          text={["Its ABOUT time you got your nails done!", "AHAHA get it?", "I do nails, come get your nails done"]}
                          typingSpeed={75}
                          pauseDuration={2500}
                          showCursor={true}
                          cursorCharacter="|"
                          font-family='Indie Flower'
                        />  
                        </div>
                      </div>
                    </GlareHover>
                  </div>
              
           
        <div className="schedule">
               
          <div className="page-content">
            <GlareHover> 
              <div className="card bg-[#B486AB] rounded-lg shadow-md flex items-center justify-center ">
                 <h1 className='text-2xl p-3'>Schedule</h1>
              </div>
            </GlareHover> 
            <GlareHover> 
              <div className="card bg-[#B486AB] rounded-lg shadow-md flex flex-col items-center justify-center">
                <p className='text-xl'>Friday - Sunday</p>
                <p className='text-xl'>9:00am - 5:00pm</p>
                <p className='text-xl'>Daystar University, Athi River</p>
              </div>
            </GlareHover> 
          </div>
        </div>
        <div className="socials">
                    <div className="page-content">

                        <GlareHover>
                            <div className="card bg-[#82667F] rounded-lg shadow-md flex items-center justify-center">
                                <h1 className="text-2xl">Socials</h1>
                            </div>
                        </GlareHover>
                        
                        <GlareHover>
                            <div className="card bg-[#DD9AC2] rounded-lg shadow-md flex flex-col items-center justify-center">
                                <button className="text-2xl">
                                    <a href="https://www.instagram.com/EclecticNailsKe/">instagram</a>
                                </button>
                            </div>
                        </GlareHover>
                    </div>          
        </div>
      </div>
    </PageWrapper>
    </>
  )
}

export default App
