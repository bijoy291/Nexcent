function Hero() {
  return (
    <div className="max-w-1440px hpx-599px mt-20 justify-between bg-gray-100 pb-3.5">
      <div className="flex justify-between p-5">
        <div className="p-7 font-serif w-px-1440px">
          <h1 className="text-5xl">
            Lessons and insights
            <br />
            <span className="text-green-500">from 8 years</span>
          </h1>
          <p className="text-sm mt-5 text-gray-500">
            Where to grow your business as a photographer: site or social media?
          </p>
          <button className="w-27 h-9 bg-green-500 border-0 rounded-sm mt-5 text-white cursor-pointer">
            Register
          </button>
        </div>
        <div>
          <img src="/image/image1/Illustration.png" alt="" />
        </div>
      </div>
      <img className="ml-145" src="/image/Dot.png" alt="" />
    </div>
  );
}
export default Hero;
