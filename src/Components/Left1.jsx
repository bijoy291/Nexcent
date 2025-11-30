import { FiSend } from "react-icons/fi";
function Left1() {
  return (
    <div className="text-white flex gap-20 pt-20">
      <div>
        <h1 className="font-semibold">Company</h1>
        <div className="flex flex-col text-sm gap-1 mt-2">
          <a href="#">About us</a>
          <a href="#">Blog</a>
          <a href="#">Contact us</a>
          <a href="#">Pricing</a>
          <a href="#">Testimonial</a>
        </div>
      </div>
      <div>
        <h1 className="font-semibold">Support</h1>
        <div className="flex flex-col text-sm gap-1 mt-2">
          <a href="#">Help center</a>
          <a href="#">Terms and service</a>
          <a href="#">Legal</a>
          <a href="#">Privacy policy</a>
          <a href="#">Status</a>
        </div>
      </div>
      <div>
        <h1 className="font-semibold">Stay up to date</h1>
        <div className="flex mt-3 items-center">
          <input
            className="pl-2 bg-gray-500 text-white h-7 rounded-sm"
            type="text"
            placeholder="Your email address"
          />
          <div className="-translate-x-8">
            <FiSend />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Left1;
