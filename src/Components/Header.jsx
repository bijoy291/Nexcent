function Header() {
  return (
    <div className="max-w-1440px hpx-40px flex m-auto p-2 justify-between font-semibold font-sans items-center pt-1.5">
      <div>
        <img src="/image/image1/Logo.png" alt="" />
      </div>
      <div className="flex gap-10">
        <a href="#">Home</a>
        <a href="#">Service</a>
        <a href="#">Feature</a>
        <a href="#">Product</a>
        <a href="#">Testimonial</a>
        <a href="#">FAQ</a>
      </div>
      <div className="justify-center items-center">
        <button className="text-green-500 pr-10 cursor-pointer">Login</button>
        <button className="w-29 h-9 border-none bg-green-500 text-white rounded-md cursor-pointer">
          Sing up
        </button>
      </div>
    </div>
  );
}
export default Header;
