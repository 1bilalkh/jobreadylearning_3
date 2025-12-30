import { NavLink } from 'react-router-dom';

function Header() {
  return (

    <div className='menu p-4 bg-gray-100'>
     <div className="md:container md:mx-auto">
      <ul className='flex gap-4'>
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? "text-red-500" : "text-gray-700"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              isActive ? "text-red-500" : "text-gray-700"
            }
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/services" 
            className={({ isActive }) => 
              isActive ? "text-red-500" : "text-gray-700"
            }
          >
            Services
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/portfolio" 
            className={({ isActive }) => 
              isActive ? "text-red-500" : "text-gray-700"
            }
          >
            Portfolio
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              isActive ? "text-red-500" : "text-gray-700"
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>
      </div>
    </div>
  );
}

export default Header;
