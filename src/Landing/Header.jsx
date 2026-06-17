import { useState } from "react";
function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    

  return (
    <div>
        <header className="flex justify-between items-center px-5 py-4 bg-[#0a0f1e]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
                        <div className="flex items-center gap-2">
                            <span className="text-xl font-bold bg-gradient-to-r from-white to-[#6c63ff] bg-clip-text text-transparent">
                                Boxmarket
                            </span>
                        </div>
        
                        <nav className="hidden md:flex gap-8">
                            <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                Home
                            </li>
                            <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                Per-Morket
                            </li>
                            <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                About
                            </li>
                            <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                Contact
                            </li>
                        </nav>
        
                        <div className="flex gap-3 items-center">
                            <button
                                className="md:hidden text-white text-2xl"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                ☰
                            </button>
                        </div>
        
                        {isMenuOpen && (
                            <div className="absolute top-[70px] left-0 right-0 bg-[#0a0f1e] border-b border-white/10 flex flex-col p-5 gap-4 md:hidden">
                                <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                    Home
                                </li>
                                <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                    Per-Morket
                                </li>
                                <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                    About
                                </li>
                                <li className="text-white list-none font-semibold cursor-pointer hover:text-gray-400 transition">
                                    Contact
                                </li>
                            </div>
                        )}
                    </header>
      
    </div>
  )
}

export default Header
