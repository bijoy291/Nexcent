function Helping() {
  return (
    <div className="flex justify-around font-sans bg-gray-100 p-5">
      <div>
        <h1 className="text-3xl font-semibold">
          Helping a local <br />
          <span className="text-green-500">business reinvent itself</span>
        </h1>
        <p className="text-gray-400 text-sm mt-5">
          We reached here with our hard work and dedication
        </p>
      </div>
      <div>
        <div className="flex gap-7">
          <div className="flex items-center">
            <img className="w-11 h-11" src="/image/Icon (3).png" alt="" />
            <div className="ml-4">
              <h1 className="font-semibold text-2xl">2,245,341</h1>
              <p className="textpx-13px">Members</p>
            </div>
          </div>
          <div className="flex">
            <img src="/image/Icon (4).png" alt="" />
            <div className="ml-4">
              <h1 className="font-semibold text-2xl">46,328</h1>
              <p className="textpx-13px">Clubs</p>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex gap-7">
            <div className="flex items-center">
              <img src="/image/Icon (5).png" alt="" />
              <div className="ml-4">
                <h1 className="font-semibold text-2xl">828,867</h1>
                <p className="textpx-13px">Event Bookings</p>
              </div>
            </div>
            <div className="flex items-center">
              <img className="w-10 h-10" src="/image/Icon (6).png" alt="" />
              <div className="ml-4">
                <h1 className="font-semibold text-2xl">1,926,436</h1>
                <p className="textpx-13px">Payments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Helping;
