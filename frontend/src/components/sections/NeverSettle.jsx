import { Check } from "lucide-react";
import Button from "../ui/Button";

const NeverSettle = () => {
    const features = [
        "Management capabilities",
        "Source of Finance",
        "Building Techniques"
    ];

    return (
        <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Text Content */}
                    <div className="space-y-10">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-[#2596be] text-sm font-semibold uppercase tracking-wider">
                                Never Settle
                            </span>
                            <div className="h-px bg-[#2596be] flex-1 max-w-20"></div>
                        </div>
                        {/* Main Heading */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extralight text-gray-900 font-['Playfair_Display'] leading-tight">
                            Looking to Buy or<br />Sell a Home?
                        </h2>

                        {/* Descriptive Paragraph */}
                        <p className="text-gray-700 text-sm sm:text-base md:text-md leading-relaxed">
                            We're the most respected company in the industry because we deliver extraordinary experiences by defying mediocrity and always giving you <span className="hidden sm:inline"><br /></span> 121% of what you expect from us.
                        </p>

                        {/* Feature List */}
                        <ul className="space-y-2">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-center gap-4">
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-700 flex items-center justify-center flex-shrink-0">
                                        <Check className="w-3 h-3 text-gray-700" />
                                    </div>
                                    <span className="text-gray-700 text-sm">
                                        {feature}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        {/* Call-to-Action Button */}
                        <div className="flex justify-start">
                            <Button text="LEARN MORE" />
                        </div>
                    </div>

                    {/* Right Column - Image with Overlay */}
                    <div className="relative">
                        {/* Building Image */}
                        <div className="relative overflow-hidden rounded-lg aspect-[4/5]">
                            <img
                                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1000"
                                alt="Modern building architecture"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Overlay Text Box */}
                        <div className="absolute left-4 sm:left-6 lg:left-[-200px] bottom-[-30px] lg:bottom-[-30px] right-4 sm:right-6 lg:right-auto lg:max-w-sm bg-white p-4 sm:p-6 lg:p-2 shadow-lg rounded-lg lg:rounded-xs">
                            {/* Blue vertical line */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2596be] rounded-l-lg lg:rounded-l-none"></div>

                            {/* Content */}
                            <div className="pl-4 sm:pl-5">
                                <p className="text-gray-700 text-xs sm:text-sm md:text-xs leading-relaxed mb-3 sm:mb-4">
                                    ROBIGAN affiliate agency will help you take advantage of current market opportunities and help you make the right choice for the long term.
                                </p>
                                <p className="text-blue-500 font-semibold text-sm sm:text-base">
                                    Christopher Jane
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Statistics Section */}
                <div className="mt-20 sm:mt-32 lg:mt-40 pt-12 sm:pt-16 lg:pt-20 border-t border-gray-200">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                        {/* Statistic 1 */}
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-semibold text-gray-900 mb-2">
                                20K
                            </div>
                            <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-light">
                                SATISFIED CLIENTS
                            </div>
                        </div>

                        {/* Statistic 2 */}
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-semibold text-gray-900 mb-2">
                                30K
                            </div>
                            <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-light">
                                REAL ESTATE SALES
                            </div>
                        </div>

                        {/* Statistic 3 */}
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-semibold text-gray-900 mb-2">
                                99%
                            </div>
                            <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-light">
                                CLIENT SATISFACTION
                            </div>
                        </div>

                        {/* Statistic 4 */}
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-semibold text-gray-900 mb-2">
                                10+
                            </div>
                            <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-light">
                                WORK EXPERIENCE
                            </div>
                        </div>
                    </div>
                    <div className=" pb-20 border-b border-gray-200 w-full"></div>
                </div>
            </div>
        </section>
    );
};

export default NeverSettle;