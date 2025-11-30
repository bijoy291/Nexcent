import { FaInstagram } from "react-icons/fa";
import { TiSocialDribbble } from "react-icons/ti";
import { FaTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import Left1 from "./Left1";
function Bottom() {
  return (
    <div className="bg-gray-600 h-70 flex mb-20">
      <div className="p-20 justify-evenly">
        <div className="flex items-center gap-5">
          <img src="/image/image1/Logo.png" alt="" />
          <h1 className="text-3xl font-semibold text-white">Nexcent</h1>
        </div>
        <p className="text-sm text-gray text-white mt-3">
          Copyright © 2020 Nexcent ltd.
          <br />
          All rights reserved
        </p>
        <div className="flex text-white mt-3 gap-2">
          <FaInstagram />
          <TiSocialDribbble />
          <FaTwitter />
          <FaYoutube />
        </div>
      </div>
      <Left1 />
    </div>
  );
}
export default Bottom;
