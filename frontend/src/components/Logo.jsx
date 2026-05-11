import logo from "../assets/brandLogo.png";

const Logo = () => {
  return (
    <div className="flex items-center">
      <img
        src={logo}
        alt="Classic Doors & Aluminium"
        className="h-26 md:h-32 lg:h-32 w-auto object-contain drop-shadow-[0_15px_40px_rgba(255,215,0,0.25)]"
      />
    </div>
  );
};

export default Logo;