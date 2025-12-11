import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../../assests/logo.png"
import UserContent from "../../store/Contextapi";
import { useOnlineOffline } from "../../hooks/useOnline/Offline";

const Header = () => {
  const [show, setShow] = useState(false);


  const data=useContext(UserContent)            //context api
console.log("conextapiex:",data);



  const toggle = () => {
    setShow(!show);
  };
  const state=useOnlineOffline();
  console.log(state);

  return (
    <div className="2xl:container mx-auto sticky top-0 z-50 bg-white shadow-md">
    <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2">
      {/* logo */}
      <div className="flex justify-between">
        <div className="flex flex-row justify-start items-center">
          <img className="h-[10vh]" src={Logo} alt="" />
          <p>Store</p>
        </div>
  
        <div>
          {show ? (
            <svg
              onClick={toggle}
              className="block md:hidden"
              viewBox="0 0 21 21"
              fill="currentColor"
              height="1em"
              width="1em"
              aria-label="Close menu"
            >
              <g fill="none" fillRule="evenodd" stroke="currentColor">
                <path d="M15.5 15.5l-10-10zM15.5 5.5l-10 10" />
              </g>
            </svg>
          ) : (
            <svg
              onClick={toggle}
              className="block md:hidden"
              viewBox="0 0 1024 1024"
              fill="currentColor"
              height="1em"
              width="1em"
              aria-label="Open menu"
            >
              <path d="M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4 3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4 3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4 3.6-8-8-8z" />
            </svg>
          )}
        </div>
      </div>
  
      {/* content */}
      <div className={show ? "block" : "hidden md:block"}>
        <ul className="flex flex-col justify-center items-center md:flex-row md:justify-end h-full gap-4">
          <li id="home">
            <Link to="/" onClick={toggle}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" onClick={toggle}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={toggle}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/cart" onClick={toggle}>
             Cart
            </Link>
          </li>
          {/* <li>store {data.name}</li> */}
          <li>store </li>
        </ul>
      </div>
    </div>
  </div>
  
   
  );
};

export default Header;