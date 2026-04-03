import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-semibold border-b-2 border-blue-500 pb-1"
      : "text-gray-600 hover:text-blue-400";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <NavLink to="/" className="text-2xl font-bold text-blue-600">
          React Query App
        </NavLink>

        <ul className="flex gap-6 text-lg">
          <li>
            <NavLink to="/" className={linkStyle}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/rq" className={linkStyle}>
              FetchRQ
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;

// import React from 'react'
// import { NavLink } from 'react-router-dom'

// const Header = () => {
//   return (
//     <header>
//       <div>
//         <NavLink to="/">React Query</NavLink>
//         <ul>
//           <li>
//             <NavLink to="/">Home</NavLink>
//           </li>
//           <li>
//             <NavLink to="/trad">FetchOld</NavLink>
//           </li>
//           <li>
//             <NavLink to="/rq">FetchRQ</NavLink>
//           </li>
//         </ul>
//       </div>
//     </header>
//   );
// }

// export default Header