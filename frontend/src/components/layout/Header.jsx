  import { useState } from "react"
  import { MessageCircleMore, ChevronDown, Menu, X } from "lucide-react"
  import ContactButton from "../ui/Button"

  const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="text-2xl font-bold">
              <h1 className="text-blue-500 text-xl sm:text-2xl lg:text-3xl font-['Playfair_Display']">NexaSpace</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-4">
              <ul className="flex gap-4 text-gray-800">
                <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors">About Us</li>
                <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors">Sustainability</li>
                <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors">Communities</li>
                <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors">Offers</li>
              </ul>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-4">
              <div className="relative">
                <select 
                  name="language" 
                  id="language" 
                  className="appearance-none font-medium rounded-lg px-3 py-2 pr-8 bg-white text-sm font-medium text-gray-800 border border-gray-300 hover:border-gray-400 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="english">English</option>
                  <option value="kannada">Kannada</option>
                  <option value="arabic">Arabic</option>
                  <option value="german">German</option>
                  <option value="turkish">Turkish</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
              <span className="hidden xl:flex items-center gap-2 font-medium text-sm text-gray-800 hover:text-blue-500 cursor-pointer transition-colors whitespace-nowrap">
                <MessageCircleMore className="w-4 h-4" />WhatsApp
              </span>
              <div className="hidden lg:block">
                <ContactButton />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-800 hover:text-blue-500 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden pb-4 border-t border-gray-200">
              <nav className="pt-4 space-y-4">
                <ul className="space-y-3">
                  <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors py-2">About Us</li>
                  <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors py-2">Sustainability</li>
                  <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors py-2">Communities</li>
                  <li className="font-medium hover:text-blue-500 cursor-pointer transition-colors py-2">Offers</li>
                </ul>
                <div className="pt-4 space-y-4 border-t border-gray-200">
                  <div className="relative">
                    <select 
                      name="language" 
                      id="language-mobile" 
                      className="w-full appearance-none font-medium rounded-lg px-4 py-2 pr-10 bg-white text-sm font-medium text-gray-800 border border-gray-300 hover:border-gray-400 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                    >
                      <option value="english">English</option>
                      <option value="kannada">Kannada</option>
                      <option value="arabic">Arabic</option>
                      <option value="german">German</option>
                      <option value="turkish">Turkish</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                  <span className="flex items-center gap-2 font-medium text-sm text-gray-800 hover:text-blue-500 cursor-pointer transition-colors py-2">
                    <MessageCircleMore className="w-4 h-4" />WhatsApp
                  </span>
                  <div>
                    <ContactButton />
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    )
  }

  export default Header