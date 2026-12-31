const Footer = () => {
  return (
    <div className="w-full h-screen py-20 px-20 flex">
      <div className="w-1/2 h-full flex flex-col justify-between font-bold">
        <div className="heading">
          <h1 className="text-[8vw] uppercase leading-none -mb-6">Eye-</h1>
          <h1 className="text-[8vw] uppercase leading-none -mb-10">Opening</h1>
        </div>
        <h3>Ochi</h3>
      </div>
      <div className="w-1/2 h-full flex flex-col justify-between font-bold">
        <h1 className="text-[5vw] uppercase leading-none -mb-8">
          Presentation
        </h1>
        <div className="dets mt-10 ">
          <a className="block text-xl font-light" href="#Facebook"></a>
          <a className="block text-xl font-light" href="#Instagram"></a>
          <a className="block text-xl font-light" href="#Twitter"></a>

        </div>
      </div>
    </div>
  );
}

export default Footer
