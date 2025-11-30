function HowLike() {
  return (
    <div className="flex gap-20 mt-30 pb-6 justify-around">
      <div className="-mt-12 ">
        <img src="/image/pana.png" alt="" />
      </div>
      <div className="w-150">
        <h1 className="text-3xl font-semibold">
          How to design your site footer like
          <br />
          we did
        </h1>
        <p className="text-sm text-gray-400 mt-3 w-120">
          Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
          augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque
          elit erat a magna. Donec quis erat at libero ultrices mollis. In hac
          habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi
          facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet
          urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur
          quis massa. Praesent felis est, finibus et nisi ac, hendrerit
          venenatis libero. Donec consectetur faucibus ipsum id gravida.
        </p>
        <button className="bg-green-500 border-0 w-30 h-9 rounded-sm mt-8 text-white cursor-pointer">
          Learn More
        </button>
      </div>
    </div>
  );
}
export default HowLike;
