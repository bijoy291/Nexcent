import { FaArrowRightLong } from "react-icons/fa6";
function Tesla() {
  return (
    <div className="flex mt-20 gap-20">
      <img src="/image/image 9.png" alt="" />
      <div className="mt-2">
        <p className="text-sm text-gray-400 mb-2">
          Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis
          sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus.
          Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut
          molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula
          molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue
          ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu
          turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim
          sapien, vitae placerat ante feugiat eget. Quisque vulputate odio
          neque, eget efficitur libero condimentum id. Curabitur id nibh id sem
          dignissim finibus ac sit amet magna.
        </p>
        <span className="text-green-500 font-semibold">Tim Smith</span>
        <p className="text-sm text-gray-400 ">
          British Dragon Boat Racing Association
        </p>
        <div className="flex items-center gap-8 mt-6">
          <img src="/image/Logo (8).png" at="" />
          <img src="/image/image1/Logo (2).png" at="" />
          <img src="/image/image1/Logo (3).png" at="" />
          <img src="/image/image1/Logo (4).png" at="" />
          <img src="/image/image1/Logo (5).png" at="" />
          <img src="/image/image1/Logo (6).png" at="" />
          <a
            className="text-green-500 font-semibold flex items-center justify-center gap-2"
            href=""
          >
            Meet all customers
            <FaArrowRightLong />
          </a>
        </div>
      </div>
    </div>
  );
}
export default Tesla;
