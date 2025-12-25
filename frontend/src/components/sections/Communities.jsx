    import { ArrowRight } from "lucide-react";

    const Communities = () => {
    const properties = [
        {
        id: 1,
        type: "FAMILY HOUSE",
        price: "$500K",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800"
        },
        {
        id: 2,
        type: "APARTMENT",
        price: "$350K",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800"
        },
        {
        id: 3,
        type: "GUEST HOUSE",
        price: "$455K",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
        }
    ];

    return (
        <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {/* Left Side - Title and Heading */}
            <div>
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <span className="text-[#2596be] text-xs sm:text-sm font-semibold uppercase tracking-wider">
                    COMMUNITIES
                </span>
                <div className="h-px bg-[#2596be] flex-1 max-w-20"></div>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight text-gray-900 font-['Playfair_Display'] leading-tight">
                Exclusive Access to<br className="hidden sm:inline" /> Local Experts
                </h2>
            </div>

            {/* Right Side - Description */}
            <div className="flex items-center">
                <p className="text-gray-700 text-sm sm:text-base md:text-md leading-relaxed">
                With experts in every part of the world, we are local everywhere, allowing us <span className="hidden sm:inline"><br /></span> to walk alongside our clients at every stage of their journey. With innovative technology and unrivaled service, we ensure that your home is connected with buyers, locally and worldwide.
                </p>
            </div>
            </div>

            {/* Property Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {properties.map((property) => (
                <div key={property.id} className="group cursor-pointer">
                {/* Image */}
                <div className="relative overflow-hidden mb-4 aspect-[3/3]">
                    <img
                    src={property.image}
                    alt={property.type}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                {/* Content */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 uppercase mb-1">
                        {property.type}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                        Start from <span className="text-[#2596be] font-bold">{property.price}</span>
                    </p>
                    </div>
                    {/* Arrow Button */}
                    <button className="w-10 h-10 flex-shrink-0 rounded-full border-2 border-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-300 group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                </div>
                </div>
            ))}
            </div>
        </div>
        </section>
    );
    };

    export default Communities;