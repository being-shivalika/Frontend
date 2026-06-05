const Navbar = () => {
  return (
    <>
      <nav className="px-6 py-4 mt-5 flex justify-between relative">
        <h2>SHIVALIKA MEHRA</h2>
        <div className="flex justify-evenly gap-6">
          <div className="">
            <button>about</button>
          </div>
          <div className="">
            <button>Projects</button>
          </div>
          <div className="">
            <button>Education</button>
          </div>
          <div className="">
            <button>Contact</button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
