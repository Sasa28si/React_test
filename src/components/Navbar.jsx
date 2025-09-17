const Navbar = () => {
  return (
    <div className="navbar py-7 flex justify-between items-center">
      <div className="logo">
        <h1 className="text-3xl font-bold">Portfolio</h1>
      </div>
      <ul className="menu flex items-center gap-10 fixed left-1/2 -translate-x-1/2">
        <li>
          <a href="#" className="text-lg font-medium">
            Home
          </a>
        </li>
        <li>
          <a href="#" className="text-lg font-medium">
            About
          </a>
        </li>
        <li>
          <a href="#" className="text-lg font-medium">
            Project
          </a>
        </li>
        <li>
          <a href="#" className="text-lg font-medium">
            Contact
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
