function Navbar({ darkMode, setDarkMode }) {

  return (

    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        HireMind
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-white text-black px-4 py-2 rounded-lg"
      >
        {darkMode ? "Light" : "Dark"}
      </button>

    </nav>
  );
}

export default Navbar;