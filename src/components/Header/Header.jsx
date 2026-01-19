import React from 'react'
import Logo from './Images/Logo.svg'

const Header = () => {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img src={Logo} alt="Logo" className="h-8 w-auto" />
          </div>
          <nav>
            <ul className="flex items-center gap-8 text-gray-700 font-medium">
              <li>
                <a href="#" className="hover:text-blue-600 transition">
                  Product
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition">
                  Log In
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="bg-[#5468E7]/80 text-white px-5 py-2 rounded-lg hover:bg-[#5468E7] transition"
                >
                  Access
                </a>
              </li>
            </ul>
          </nav>

        </div>
      </div>
    </header>
  )
}

export default Header
