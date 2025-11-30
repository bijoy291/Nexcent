import { FaArrowRightLong } from "react-icons/fa6";
function Caring() {
  return (
    <div className="mt-10 font-sans">
      <div className="text-center">
        <h2 className="text-3xl font-semibold">Caring is the new marketing</h2>
        <p className="text-sm text-gray-400 mt-3">
          The Nexcent blog is the best place to read about the latest membership
          insights,
          <br />
          trends and more. See who's joining the community, read about how our
          community
          <br />
          are increasing their membership income and lot's more.
        </p>
      </div>
      <div className="flex justify-between mt-10">
        <div className="items-center">
          <img src="/image/image 18.png" alt="" />
          <div className="w-60 h-35 bg-white shadow-2xl text-center -translate-y-20 ml-15 rounded-xl">
            <p className="p-4">
              Creating Streamlined Safeguarding Processes with OneRen
            </p>
            <a
              className="text-green-500 font-semibold flex items-center gap-2 ml-20"
              href=""
            >
              Readmore <FaArrowRightLong />
            </a>
          </div>
        </div>

        <div className="items-center">
          <img src="/image/image 19.png" alt="" />
          <div className="w-60 h-35 bg-white shadow-2xl text-center -translate-y-20 ml-15 rounded-xl">
            <p className="p-4">
              What are your safeguarding responsibilities and how can you manage
              them?
            </p>
            <a
              className="text-green-500 font-semibold flex items-center gap-2 ml-20"
              href=""
            >
              Readmore <FaArrowRightLong />
            </a>
          </div>
        </div>

        <div className="items-center">
          <img src="/image/image 20.png" alt="" />
          <div className="w-60 h-35 bg-white shadow-2xl text-center -translate-y-20 ml-15 rounded-xl">
            <p className="p-4 ">
              Revamping the Membership Model with Triathlon Australia
            </p>
            <a
              className="text-green-500 font-semibold flex items-center gap-2 ml-20"
              href=""
            >
              Readmore <FaArrowRightLong />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-30 text-center h-40">
        <h1 className="text-4xl font-semibold">
          Pellentesque suscipit fringilla libero eu.
        </h1>
        <button className="flex items-center text-center w-30 h-9.5 bg-green-500 text-white pl-2 rounded-sm mt-10 ml-130 border-none cursor-pointer">
          Get a Demo <FaArrowRightLong />
        </button>
      </div>
    </div>
  );
}
export default Caring;
