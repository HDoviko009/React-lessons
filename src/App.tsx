import './App.css'



function App(){
 return (
  <div className="flex justify-center items-center space-x-50 bg-[url('/images/bg-pic.jpg')] bg-no-repeat bg-cover w-100vw h-screen
   backdrop-blur-4xl">
    {/* Left Div */}
    <div className='flex flex-col space-y-10 justify-center items-center mb-10'>
      <img src="/images/profile.jpg" alt="" className='rounded-full size-70'/>

      {/* Icons Div */}
      <div className='flex justify-center items-center space-x-10'>
        <img src="/icons/instagram.png" alt="" className='size-8'/>
        <img src="/icons/facebook.png" alt="" className='size-8'/>
        <img src="/icons/twitter.png" alt="" className='size-8'/>
        {/* <img src="/icons/github.png" alt="" className='size-8'/> */}
      </div>
    </div>

    {/* Right Div */}
    <div className='flex flex-col justify-center items-center space-y-9 mb-0'>
      <div>
        <p className='text-4xl text-white'>Hartson Doviko</p>
        <p className='text-2xl text-white'>Web & Mobile Developer</p>
      </div>

      <div className='border-4 border-white rounded-2xl justify-center items-center'>
        <p className='uppercase text-white mt-4 w-lg h-10 text-lg'>about me</p>
      </div>
      <div className='border-4 border-white rounded-2xl justify-center items-center'>
        <p className='uppercase text-white mt-4 w-lg h-10 text-lg'>lookbook</p>
      </div>
      <div className='border-4 border-white rounded-2xl justify-center items-center'>
        <p className='uppercase text-white mt-4 w-lg h-10 text-lg'>collaborations</p>
      </div>
      <div className='border-4 border-white rounded-2xl justify-center items-center'>
        <p className='uppercase text-white mt-4 w-lg h-10 text-lg'>work with me</p>
      </div>
    </div>
  </div>
 )
}

export default App;