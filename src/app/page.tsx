import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fefcf8]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-[#fefcf8]">
        <div className="w-8 h-8 bg-[#00704a] rounded flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-full"></div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="w-8 h-8 bg-[#00704a] rounded-full"></div>
          <button className="bg-[#00704a] text-white px-6 py-2 rounded-lg font-medium">
            SIGN IN
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="starbucks-text text-8xl md:text-9xl leading-none">
            <span className="text-[#00704a]">STAR</span>
            <span className="text-[#d2691e]">BUCKS</span>
          </h1>
          <p className="text-[#00704a] text-2xl font-semibold mt-4">Brewed Simplicity</p>
        </div>

        {/* Main Drink Image */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="w-64 h-80 bg-[#d2691e] rounded-lg relative overflow-hidden">
              <div className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full"></div>
              <div className="absolute top-16 left-8 right-8 h-32 bg-gradient-to-b from-white to-[#f5deb3] rounded-lg"></div>
              <div className="absolute top-48 left-8 right-8 h-16 bg-gradient-to-r from-[#d2691e] to-[#cd853f] rounded-lg"></div>
            </div>
            <div className="absolute -top-2 -left-2 w-72 h-84 border-2 border-[#90ee90] rounded-lg opacity-30"></div>
          </div>
        </div>

        {/* Drink Navigation */}
        <div className="flex justify-center space-x-8 mb-12">
          {['Espresso', 'Americano', 'Pumpkin', 'Latte', 'Gingerbread Latte'].map((drink) => (
            <div key={drink} className="flex flex-col items-center">
              <div className="w-6 h-6 bg-[#fefcf8] rounded mb-2"></div>
              <span className="text-[#00704a] text-sm font-medium">{drink}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Text and Featured Drink */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gray-600 leading-relaxed">
              Step into Spring with The Aroma Of freshly & brewed Inspiration — At Starbucks, Every Sip Fills Your Day With Sunshine. Here, Coffee Isn't Just A Drink, It's A Story You Hold In Your Hands Like The First Warm Ray Of April.
            </p>
          </div>
          <div className="text-center">
            <button className="bg-[#d2691e] text-white px-8 py-3 rounded-lg font-medium mb-6">
              Taste the Season →
            </button>
            <div className="drink-card bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 bg-[#00704a] rounded-full"></div>
                <span className="text-[#00a86b] text-lg font-bold">4.75$</span>
                <div className="w-8 h-8 bg-[#00704a] rounded-full"></div>
              </div>
              <h3 className="text-[#00704a] text-xl font-bold mb-2">Pumpkin Spice Latte</h3>
              <p className="text-gray-600 text-sm">
                This aromatic coffee with milk, seasoned with a spicy blend of cinnamon, nutmeg and cloves, embodies the taste of cozy autumn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page Slogan */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="text-right">
              <h2 className="starbucks-text text-5xl text-[#d2691e] mb-4">Crafted</h2>
              <h2 className="starbucks-text text-5xl text-[#00704a]">Brewed</h2>
            </div>
            <div className="text-left">
              <h2 className="starbucks-text text-5xl text-[#00704a] mb-4">Comfort.</h2>
              <h2 className="starbucks-text text-5xl text-[#d2691e]">Connections.</h2>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-64 h-48 bg-gray-200 rounded-lg transform rotate-12">
              <div className="absolute inset-4 bg-white rounded-lg flex items-center justify-center">
                <div className="w-16 h-20 bg-[#d2691e] rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Collection */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="starbucks-text text-6xl mb-12">
            <span className="text-[#00704a]">Seasonal</span>
            <span className="text-[#d2691e]"> Collection</span>
          </h2>
          
          <div className="relative mb-8">
            <div className="flex justify-center items-center space-x-8">
              <div className="floating-cup w-16 h-20 bg-[#d2691e] rounded-lg"></div>
              <div className="w-32 h-40 bg-white rounded-lg relative shadow-lg">
                <div className="absolute top-4 left-4 w-6 h-6 bg-[#00704a] rounded-full"></div>
                <div className="absolute top-12 left-4 right-4 h-16 bg-gradient-to-b from-[#f5deb3] to-white rounded-lg"></div>
              </div>
              <div className="floating-cup w-16 h-20 bg-[#00704a] rounded-lg"></div>
            </div>
            <div className="flex justify-center items-center space-x-8 mt-8">
              <div className="floating-cup w-16 h-20 bg-[#00704a] rounded-lg"></div>
              <div className="floating-cup w-16 h-20 bg-[#d2691e] rounded-lg"></div>
            </div>
          </div>
          
          <h3 className="text-gray-600 text-xl mb-6">Pumpkin Cream Cold Brew</h3>
          
          <div className="flex items-center justify-center space-x-8">
            <div className="w-8 h-8 bg-[#00704a] rounded-full"></div>
            <button className="bg-[#00704a] text-white px-8 py-3 rounded-lg font-medium">
              Shop Now →
            </button>
            <div className="w-8 h-8 bg-[#00704a] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Bottom Call to Action */}
      <section className="px-6 py-16 text-center">
        <h2 className="starbucks-text text-6xl mb-8">
          <span className="text-[#00704a]">Try somethin</span>
          <span className="text-[#d2691e]">g new</span>
        </h2>
        <button className="bg-[#d2691e] text-white px-8 py-3 rounded-lg font-medium text-lg">
          Taste the Season →
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-[#fefcf8] border-t border-gray-200 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="w-8 h-8 bg-[#00704a] rounded-full mb-4 md:mb-0"></div>
            
            <div className="flex space-x-8 mb-4 md:mb-0">
              {['Shop', 'About Us', 'Cart', 'Gift Cards'].map((link) => (
                <a key={link} href="#" className="text-gray-600 hover:text-[#00704a] transition-colors">
                  {link}
                </a>
              ))}
            </div>
            
            <div className="text-right text-sm text-gray-600">
              <div>Contact Us</div>
              <div>Phone: +44 20 3047 2656</div>
              <div>Email: PressEMEA@starbucks.com</div>
            </div>
          </div>
          
          <div className="text-center text-xs text-gray-500 mt-4">
            © 2020 Starbucks Coffee Company. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
