const Cards = () => {
  return (
    <div className="w-full h-screen items-center flex gap-5 bg-zinc-100 px-28">
      <div className="card-container rounded-xl  h-[50vh] w-1/2">
        <div className="card w-full h-full bg-[#004d43] flex items-center justify-center text-white relative">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg"
            alt=""
          />
          <button className="absolute px-5 py-1 rounded-full border-2 left-10 bottom-10">
            &copy;2019-2022
          </button>
        </div>
      </div>
      <div className="card-container rounded-xl flex gap-5 h-[50vh] w-1/2">
        <div className="card w-full h-full flex items-center justify-center text-white relative bg-[#192826]">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt=""
          />
          <button className="absolute px-5 py-1 rounded-full border-2 left-10 bottom-10">
            &copy;2019-2022
          </button>
        </div>
        <div className="card w-full h-full flex items-center justify-center text-white relative bg-[#192826]">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt=""
          />
          <button className="absolute px-5 py-1 rounded-full border-2 left-10 bottom-10">
            &copy;2019-2022
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
