function Hero() {
    return (
        <>
         <div>
            <div>
                <div className="bg-gray-100 py-20 px-10 text-center">
                  <h1 className="text-6xl font-bold mb-6">
                    Building a Sustainable Future
                  </h1>

                  <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                    We deliver innovative and reliable solutions that help businesses
                    grow while maintaining the highest standards of quality and
                    environmental responsibility.
                  </p>

                  <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition">
                    Get Started
                  </button>
                </div>
            </div>

            <div>
                <div className="flex-col">
                <div className="flex h-50">
                <div className="mx-10 w-1/2 text-4xl p-10"><strong>Focusing on quality</strong>, we maintain customer trust</div>
                <div  className="mx-10 w-1/2 text-l p-10">we ensure that every installation we build has strict quality checks.Sustainable solutions for an environmentally friendly and renewable future.</div>
                </div>
                </div>
               <div className="flex flex-wrap justify-center gap-8 mt-12 mx-20">
                <div className="h-40 w-40 rounded-full bg-white shadow-lg flex items-center justify-center text-lg font-semibold hover:scale-105 transition duration-300 cursor-pointer">
                    TREND
                </div>

                <div className="h-40 w-40 rounded-full bg-gray-200 shadow-lg flex items-center justify-center text-lg font-semibold hover:scale-105 transition duration-300 cursor-pointer">
                    TellaCygate
                </div>

                <div className="h-40 w-40 rounded-full bg-gray-200 shadow-lg flex items-center justify-center text-lg font-semibold hover:scale-105 transition duration-300 cursor-pointer">
                    Business
                </div>

                <div className="h-40 w-40 rounded-full bg-gray-200 shadow-lg flex items-center justify-center text-lg font-semibold hover:scale-105 transition duration-300 cursor-pointer">
                    Headspace
                </div>

                <div className="h-40 w-40 rounded-full bg-gray-200 shadow-lg flex items-center justify-center text-lg font-semibold hover:scale-105 transition duration-300 cursor-pointer">
                    Medtronic
                </div>
                </div>
            </div>
         </div>

        </>
    );
}
 export default Hero;
