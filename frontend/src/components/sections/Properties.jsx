        import { useState, useEffect } from "react";
        import { ChevronLeft, ChevronRight, Bed, Bath, Car, Download } from "lucide-react";

        const Properties = () => {
            const [activeFilter, setActiveFilter] = useState("APARTMENT");
            const [currentIndex, setCurrentIndex] = useState(0);
            const [cardsPerView, setCardsPerView] = useState(1);

            useEffect(() => {
                const updateCardsPerView = () => {
                    if (window.innerWidth >= 1024) {
                        setCardsPerView(3);
                    } else if (window.innerWidth >= 640) {
                        setCardsPerView(2);
                    } else {
                        setCardsPerView(1);
                    }
                };

                updateCardsPerView();
                window.addEventListener('resize', updateCardsPerView);
                return () => window.removeEventListener('resize', updateCardsPerView);
            }, []);

            const filters = ["APARTMENT", "FAMILY HOUSE", "GUEST HOUSE"];

            const properties = [
                {
                    id: 1,
                    type: "APARTMENT",
                    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
                    title: "Lake Club Drive",
                    address: "1220 LAKE CLUB DRIVE, Greensboro",
                    price: "$6,495,000",
                    beds: "1-3",
                    baths: "1-3",
                    cars: "1-3"
                },
                {
                    id: 2,
                    type: "APARTMENT",
                    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800",
                    title: "Horseshoe Drive",
                    address: "1121 HORSESHOE DRIVE, Greensboro",
                    price: "$5,995,000",
                    beds: "1-3",
                    baths: "1-3",
                    cars: "1-3"
                },
                {
                    id: 3,
                    type: "APARTMENT",
                    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
                    title: "North Shore Drive",
                    address: "1461 NORTH SHORE DRIVE, Greensboro",
                    price: "$5,895,000",
                    beds: "1-3",
                    baths: "1-3",
                    cars: "1-3"
                }
            ];

            const nextSlide = () => {
                setCurrentIndex((prev) => {
                    const maxIndex = Math.max(0, properties.length - cardsPerView);
                    return prev >= maxIndex ? 0 : prev + 1;
                });
            };

            const prevSlide = () => {
                setCurrentIndex((prev) => {
                    const maxIndex = Math.max(0, properties.length - cardsPerView);
                    return prev <= 0 ? maxIndex : prev - 1;
                });
            };

            return (
                <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 bg-white">
                    <div className="max-w-7xl mx-auto">
                        {/* Header Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                            {/* Left Side - Title and Heading */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-[#2596be] text-sm font-semibold uppercase tracking-wider">
                                        PROPERTIES
                                    </span>
                                    <div className="h-px bg-[#2596be] flex-1 max-w-20"></div>
                                </div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extralight text-gray-900 font-['Playfair_Display'] leading-tight">
                                    Find Home Listings in Your Area
                                </h2>
                            </div>

                            {/* Right Side - Description and Button */}
                            <div className="flex flex-col justify-center gap-6">
                                <p className="text-gray-700 text-base leading-relaxed">
                                    Consult with a real estate agent who has experience and in-depth knowledge of the market in your area, we are always here for you.
                                </p>
                                <button className="self-start sm:self-end border-2 border-[#2596be] text-[#2596be] px-4 sm:px-6 py-2 rounded-full hover:bg-[#2596be] hover:text-white transition-colors duration-300 font-semibold text-xs sm:text-sm">
                                    EXPLORE MORE
                                </button>
                            </div>
                        </div>

                        {/* Filter Buttons and Navigation */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                            <div className="flex flex-wrap gap-3 sm:gap-4">
                                {filters.map((filter) => (
                                    <button
                                        key={filter}
                                        onClick={() => setActiveFilter(filter)}
                                        className={`px-4 sm:px-6 py-2 rounded-full font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap ${
                                            activeFilter === filter
                                                ? "bg-[#2596be] text-white"
                                                : "bg-white text-gray-700 border border-gray-300 hover:border-[#2596be]"
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>

                            {/* Navigation Arrows */}
                            <div className="flex gap-2">
                                <button
                                    onClick={prevSlide}
                                    className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center hover:border-[#2596be] hover:text-[#2596be] transition-colors"
                                    aria-label="Previous slide"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="w-10 h-10 rounded-full bg-[#2596be] text-white flex items-center justify-center hover:bg-[#1e7a9e] transition-colors"
                                    aria-label="Next slide"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Property Cards */}
                        <div className="relative overflow-hidden">
                            <div 
                                className="flex gap-4 transition-transform duration-300 ease-in-out"
                                style={{ transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)` }}
                            >
                                {properties.map((property) => (
                                    <div key={property.id} className="flex-shrink-0 w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)] max-w-sm mx-auto sm:mx-0">
                                        <div className="bg-white rounded-xs shadow-md overflow-hidden group border border-gray-200">
                                            {/* Image with Tag */}
                                            <div className="relative">
                                                <img
                                                    src={property.image}
                                                    alt={property.title}
                                                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                                {/* Property Type Tag */}
                                                <div className="absolute top-4 left-4 bg-transparent border border-gray-300 text-blue-900 px-3 py-1 rounded-full text-xs font-semibold uppercase">
                                                    {property.type}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6">
                                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                    {property.title}
                                                </h3>
                                                <p className="text-gray-600 text-xs mb-4">
                                                    <span className="block sm:inline">{property.address}</span>
                                                    <span className="block sm:float-right sm:text-right text-lg sm:text-md font-bold text-gray-900 mt-2 sm:mt-0">
                                                        {property.price}
                                                    </span>
                                                </p>
                                                

                                                {/* Icons */}
                                                <div className="flex items-center gap-4 sm:gap-6 mb-4 flex-wrap">
                                                    <div className="flex items-center gap-2">
                                                        <Bed className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                                                        <span className="text-gray-700 text-xs">{property.beds}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Bath className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                                                        <span className="text-gray-700 text-xs">{property.baths}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Car className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                                                        <span className="text-gray-700 text-xs">{property.cars}</span>
                                                    </div>
                                                    <button className="ml-auto sm:ml-auto border-2 border-[#2596be] text-[#2596be] rounded-full hover:bg-[#2596be] hover:text-white transition-colors duration-300 font-semibold text-xs px-3 py-1.5 sm:py-1 flex items-center justify-center gap-2 whitespace-nowrap">
                                                        <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                                                        BROCHURE
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            );
        };

        export default Properties;