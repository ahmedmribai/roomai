import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";
import SquigglyLines from "../components/SquigglyLines";
import { themes } from "../utils/dropdownTypes";

export default function HomePage() {
  return (
    <div className="flex max-w-6xl mx-auto flex-col items-center justify-center py-2 min-h-screen">
      <Header />
      <main className="flex flex-1 w-full flex-col items-center justify-center text-center px-4 sm:mt-20 mt-20 relative">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <h1 className="mx-auto max-w-4xl font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-normal text-white animate-fade-in relative z-10">
          Generating dream rooms{" "}
          <span className="relative whitespace-nowrap">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              <SquigglyLines />
              <span className="relative">using AI</span>
            </span>
          </span>{" "}
          for everyone.
        </h1>
        <h2 className="mx-auto mt-8 sm:mt-12 max-w-xl text-base sm:text-lg text-gray-300 leading-7 animate-slide-up px-2 relative z-10">
          Take a picture of your room and see how your room looks in different
          themes. <span className="text-green-400 font-semibold">100% free</span> – remodel your room today.
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-10 relative z-10">
          <Link
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl text-white font-semibold px-8 py-4 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50 shadow-2xl hover:shadow-blue-500/25"
            href="/dream"
            role="button"
            aria-label="Start generating your dream room"
          >
            <span className="flex items-center space-x-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              <span>Generate your dream room</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>
          <a
            href="#features"
            className="border-2 border-gray-600 hover:border-purple-400 rounded-xl text-gray-200 hover:text-white font-medium px-8 py-4 transition-all duration-300 hover:shadow-lg hover:bg-gray-800/50 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
            role="button"
            aria-label="Learn more about features"
          >
            <span className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Learn More</span>
            </span>
          </a>
        </div>
        {/* Features Section */}
        <section id="features" className="mt-16 sm:mt-20 w-full max-w-5xl px-4">
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Transform Any Room
              </span>
              <span className="block mt-2">in Seconds</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              See the magic of AI-powered interior design with our advanced room transformation technology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 relative z-10">
            <div className="space-y-4">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 p-3 rounded-2xl shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
                <h3 className="mb-4 font-semibold text-lg text-gray-200 px-4 pt-2 flex items-center space-x-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Original Room</span>
                </h3>
                <div className="relative overflow-hidden rounded-xl group">
                  <Image
                    alt="Original photo of a room with roomAI"
                    src="/original-pic.jpg"
                    className="w-full object-cover h-80 group-hover:scale-105 transition-transform duration-500"
                    width={400}
                    height={400}
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 p-3 rounded-2xl shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
                <h3 className="mb-4 font-semibold text-lg text-gray-200 px-4 pt-2 flex items-center space-x-2">
                  <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  <span>AI Generated Room</span>
                </h3>
                <div className="relative overflow-hidden rounded-xl group">
                  <Image
                    alt="Generated photo of a room with roomAI"
                    width={400}
                    height={400}
                    src="/generated-pic-2.jpg"
                    className="w-full object-cover h-80 group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
                    ✨ AI Enhanced
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 relative z-10">
            <div className="text-center p-8 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-xl hover:shadow-blue-500/20 transition-all duration-300 group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Get your room transformation in under 30 seconds with our optimized AI processing.
              </p>
            </div>
            
            <div className="text-center p-8 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-xl hover:shadow-green-500/20 transition-all duration-300 group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Multiple Styles
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Choose from <span className="text-green-400 font-semibold">{themes.length}+</span> design themes including Modern, Vintage, and Scandinavian.
              </p>
            </div>
            
            <div className="text-center p-8 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-xl hover:shadow-purple-500/20 transition-all duration-300 group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">100% Free</span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
                No hidden costs, no subscriptions. Transform unlimited rooms completely free.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
