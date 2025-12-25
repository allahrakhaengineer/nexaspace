import { useState } from "react";
import { MoveRight, Search, DollarSign, Home, Building2, MapPin, ChevronDown } from "lucide-react";
import Button from "@mui/material/Button";
import heroImage from '../../assets/images/hero.jpg';

const Hero = () => {
  const [activeTab, setActiveTab] = useState("BUY");
  const [countryOrCity, setCountryOrCity] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [community, setCommunity] = useState("");

  const tabs = ["BUY", "RENT", "SELL", "AGENTS"];

  const locations = [
    "Select Location",
    "New York, USA",
    "Los Angeles, USA",
    "Chicago, USA",
    "Miami, USA",
    "San Francisco, USA",
    "London, UK",
    "Paris, France",
    "Dubai, UAE",
    "Toronto, Canada",
    "Sydney, Australia",
    "Singapore",
    "Tokyo, Japan"
  ];

  const priceRanges = [
    "Select Price Range",
    "$0 - $200,000",
    "$200,000 - $500,000",
    "$500,000 - $1,000,000",
    "$1,000,000 - $2,000,000",
    "$2,000,000 - $5,000,000",
    "$5,000,000+"
  ];

  const propertyTypes = [
    "Select Property Type",
    "Apartment",
    "Family House",
    "Guest House",
    "Villa",
    "Penthouse",
    "Townhouse",
    "Condo",
    "Studio"
  ];

  const communities = [
    "Select Community",
    "Ocean View Estates",
    "Green Valley",
    "Sunset Hills",
    "Riverside Community",
    "Mountain View",
    "Downtown District",
    "Parkside Residences",
    "Lakeside Village"
  ];

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[85vh] sm:h-[99vh] lg:h-[95vh] w-full mx-auto overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute bg-cover bg-center bg-no-repeat h-full w-full"
          style={{
            backgroundImage: `url(${heroImage})`
          }}
        />
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 pb-4 sm:pb-8 lg:pb-8">
          <div className="flex items-center flex-1 mt-12 sm:mt-16 md:mt-20 mb-2">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight text-white mb-2 sm:mb-4 font-['Playfair_Display'] leading-tight">
                Find a home
              </h1>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight text-white mb-2 sm:mb-4 font-['Playfair_Display'] leading-tight">
                that suits
              </h1>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight mb-4 sm:mb-6 font-['Playfair_Display'] leading-tight">
                <span className="text-white">your </span>
                <span className="text-[#2596be]">lifestyle</span>
              </h1>
              
              <p className="text-white/90 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 font-light">
                TOP LUXURY REAL ESTATE INDUSTRY LEADER 2021, 2022, AND 2023
              </p>  
              <Button 
                variant="contained" 
                className="bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-2"
                sx={{
                  borderRadius: '9999px',
                  textTransform: 'none',
                  padding: { xs: '10px 24px', sm: '12px 32px' },
                  fontSize: { xs: '12px', sm: '14px' },
                  fontWeight: '600'
                }}
              >
                EXPLORE NOW <MoveRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>

          {/* Search Bar Section - Positioned on Image */}
          <div className="relative z-20 w-full bg-black/40 backdrop-blur-sm rounded-lg sm:rounded-none sm:bg-transparent sm:backdrop-blur-none">
            <div className="p-4 sm:p-6 mx-auto max-w-7xl">
              {/* Tabs */}
              <div className="flex gap-4 sm:gap-6 md:gap-8 mb-3 overflow-x-auto scrollbar-hide -mx-4 sm:mx-0 px-4 sm:px-0">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2 px-2 font-semibold text-sm sm:text-md text-white transition-colors whitespace-nowrap ${
                      activeTab === tab
                        ? "text-[#2596be] border-b-2 border-[#2596be]"
                        : "text-white hover:text-[#2596be]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Search Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5 md:gap-7">
                {/* Country or City */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white z-10 pointer-events-none" />
                  <select
                    value={countryOrCity}
                    onChange={(e) => setCountryOrCity(e.target.value)}
                    className="w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 bg-white/10 sm:bg-transparent border-b border-white/30 sm:border-b-0 text-white focus:outline-none focus:border-b-2 focus:border-[#2596be] text-sm sm:text-base appearance-none cursor-pointer"
                    style={{ 
                      color: countryOrCity ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    {locations.map((location) => (
                      <option key={location} value={location === "Select Location" ? "" : location} style={{ background: '#1f2937', color: '#ffffff' }}>
                        {location}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none z-10" />
                </div>

                {/* Price Range */}
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white z-10 pointer-events-none" />
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 bg-white/10 sm:bg-transparent border-b border-white/30 sm:border-b-0 text-white focus:outline-none focus:border-b-2 focus:border-[#2596be] text-sm sm:text-base appearance-none cursor-pointer"
                    style={{ 
                      color: priceRange ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    {priceRanges.map((price) => (
                      <option key={price} value={price === "Select Price Range" ? "" : price} style={{ background: '#1f2937', color: '#ffffff' }}>
                        {price}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none z-10" />
                </div>

                {/* Property Type */}
                <div className="relative">
                  <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white z-10 pointer-events-none" />
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 bg-white/10 sm:bg-transparent border-b border-white/30 sm:border-b-0 text-white focus:outline-none focus:border-b-2 focus:border-[#2596be] text-sm sm:text-base appearance-none cursor-pointer"
                    style={{ 
                      color: propertyType ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    {propertyTypes.map((type) => (
                      <option key={type} value={type === "Select Property Type" ? "" : type} style={{ background: '#1f2937', color: '#ffffff' }}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none z-10" />
                </div>

                {/* Communities */}
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white z-10 pointer-events-none" />
                    <select
                      value={community}
                      onChange={(e) => setCommunity(e.target.value)}
                      className="w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 bg-white/10 sm:bg-transparent border-b border-white/30 sm:border-b-0 text-white focus:outline-none focus:border-b-2 focus:border-[#2596be] text-sm sm:text-base appearance-none cursor-pointer"
                      style={{ 
                        color: community ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
                      }}
                    >
                      {communities.map((comm) => (
                        <option key={comm} value={comm === "Select Community" ? "" : comm} style={{ background: '#1f2937', color: '#ffffff' }}>
                          {comm}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none z-10" />
                  </div>
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2.5 sm:py-2 rounded-full transition-colors flex items-center justify-center min-w-[48px] shrink-0">
                    <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;