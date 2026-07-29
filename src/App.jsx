import potatoImg from './assets/potato.jpg'
import spinachImg from './assets/spinach.jpg'
import carrotImg from './assets/carrot.jpg'
import cabbageImg from './assets/cabbage.jpg'
import tomatoImg from './assets/tomato.jpg'

const products = [
  { name: 'Potato', img: potatoImg, price: 40 },
  { name: 'Spinach', img: spinachImg, price: 55 },
  { name: 'Carrot', img: carrotImg, price: 35 },
  { name: 'Cabbage', img: cabbageImg, price: 25 },
  { name: 'Tomato', img: tomatoImg, price: 45 },
]

function App() {
  return (
    <div className="min-h-screen bg-white text-[#666] text-sm leading-relaxed">

      <div className="border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between h-20">
          <div className="text-2xl font-semibold text-[#222] font-['Rozha_One',serif]">
            <a href="#">Safira</a>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-xl mx-8">
            <select className="border border-gray-300 rounded px-3 py-2 text-sm bg-white">
              <option>All</option>
            </select>
            <form className="flex flex-1">
              <input
                type="text"
                placeholder="Search product..."
                className="flex-1 border border-gray-300 rounded-l px-3 py-2 text-sm outline-none focus:border-[#222]"
              />
              <button
                type="submit"
                className="bg-[#222] text-white px-4 py-2 text-sm rounded-r cursor-pointer hover:bg-gray-800"
              >
                <i className="fa fa-search mr-1"></i> Search
              </button>
            </form>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-sm">
              <a href="#" className="hover:text-[#222]">Login</a> / <a href="#" className="hover:text-[#222]">Sign up</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="relative text-lg text-[#222]">
                <i className="fa fa-heart-o"></i>
                <span className="absolute -top-2 -right-3 bg-[#222] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </a>
              <a href="#" className="relative text-lg text-[#222]">
                <i className="fa fa-shopping-bag"></i>
                <span className="absolute -top-2 -right-3 bg-[#222] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200 bg-[#fafafa]">
        <div className="max-w-[1200px] mx-auto px-4">
          <ul className="flex gap-8 h-12 items-center text-sm font-medium text-[#222]">
            <li><a href="#" className="hover:text-gray-600">Home</a></li>
            <li className="active text-[#222] border-b-2 border-[#222] pb-0.5"><a href="#">Shop ▾</a></li>
            <li><a href="#" className="hover:text-gray-600">Blog ▾</a></li>
            <li><a href="#" className="hover:text-gray-600">Pages ▾</a></li>
            <li><a href="#" className="hover:text-gray-600">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="bg-[#f8f8f8] py-10 border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4">
          <h1 className="text-3xl font-semibold text-[#222] font-['Rozha_One',serif] mb-1">Shop</h1>
          <div className="text-sm text-[#999]">
            <a href="#" className="hover:text-[#222]">Home</a> / <span>Shop</span>
          </div>
        </div>
      </div>

      <div className="py-10">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex gap-8">

            <aside className="w-64 shrink-0">
              <div className="mb-8">
                <h3 className="text-base font-semibold text-[#222] mb-3 pb-2 border-b border-gray-200">Categories</h3>
                <ul className="space-y-2">
                  {['spinach (11)', 'Potato (1)', 'Tomato (1)', 'Cabbage (2)', 'Carrot (0)'].map(cat => (
                    <li key={cat}>
                      <a href="#" className="text-sm hover:text-[#222] hover:pl-1 transition-all">{cat}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-base font-semibold text-[#222] mb-3 pb-2 border-b border-gray-200">Price Filter</h3>
                <div className="text-sm text-[#666]">Price: $0 — $160</div>
              </div>

              <div className="mb-8">
                <h3 className="text-base font-semibold text-[#222] mb-3 pb-2 border-b border-gray-200">Color</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <span className="w-4 h-4 rounded-full border border-gray-300 bg-amber-500 inline-block"></span> Amber
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#222] mb-3 pb-2 border-b border-gray-200">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['Health', 'Vitamins', 'Minerals'].map(tag => (
                    <a key={tag} href="#" className="text-xs bg-gray-100 px-3 py-1.5 rounded hover:bg-[#222] hover:text-white transition-colors">{tag}</a>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1">
                    <button className="border border-gray-300 px-3 py-1.5 text-sm rounded cursor-pointer bg-[#222] text-white"><i className="fa fa-th"></i></button>
                    <button className="border border-gray-300 px-3 py-1.5 text-sm rounded cursor-pointer hover:bg-gray-100"><i className="fa fa-list"></i></button>
                  </div>
                  <span className="text-sm text-[#666]">Showing 1–12 of 19 results</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <label>Sort by:</label>
                  <select className="border border-gray-300 rounded px-3 py-1.5 text-sm bg-white">
                    <option>Default sorting</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {products.map(p => (
                  <div key={p.name} className="group cursor-pointer">
                    <div className="bg-[#f8f8f8] aspect-square flex items-center justify-center overflow-hidden mb-4">
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-center">
                      <div className="text-xs uppercase tracking-wider text-[#999] mb-1">Vegetables</div>
                      <h2 className="text-sm font-semibold text-[#222] mb-1">
                        <a href="#" className="hover:text-gray-600">{p.name}</a>
                      </h2>
                      <div className="text-sm font-semibold text-[#222]">${p.price.toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-2 mt-10">
                <span className="w-9 h-9 flex items-center justify-center border border-[#222] bg-[#222] text-white text-sm rounded cursor-pointer">1</span>
                <a href="#" className="w-9 h-9 flex items-center justify-center border border-gray-300 text-sm rounded hover:bg-gray-100">2</a>
                <a href="#" className="w-9 h-9 flex items-center justify-center border border-gray-300 text-sm rounded hover:bg-gray-100"><i className="fa fa-angle-right"></i></a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1b1b2f] text-white/70 text-sm">
        <div className="max-w-[1200px] mx-auto px-4 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

            <div className="md:col-span-4">
              <div className="text-2xl font-semibold text-white font-['Rozha_One',serif] mb-5">
                <a href="#">Safira</a>
              </div>
              <p className="mb-6 leading-relaxed">
                We are a team of designers and developers that create high quality Magento, Prestashop, Opencart.
              </p>
              <ul className="space-y-3">
                <li><strong className="text-white">Address:</strong> 4710-4890 Breckinridge USA</li>
                <li><strong className="text-white">Email:</strong> support@plazathemes.com</li>
                <li><strong className="text-white">Call Us:</strong> 1-1001-234-5678</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-white font-semibold text-base mb-5">Information</h3>
              <ul className="space-y-2">
                {['Blog', 'Contact', 'Wishlist', 'About Us', 'Privacy Policy', 'Frequently Questions'].map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-white font-semibold text-base mb-5">Categories</h3>
              <ul className="space-y-2">
                {['Lentil', 'Limes', 'Mangoes', 'Chickpea', 'Avocados', 'Cauliflower'].map(cat => (
                  <li key={cat}>
                    <a href="#" className="hover:text-white transition-colors">{cat}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-white font-semibold text-base mb-5">Sign Up To Newsletter</h3>
              <p className="mb-4">Subscribe to get the latest news and updates from Safira</p>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email address..."
                  className="flex-1 px-4 py-2.5 text-sm text-[#222] outline-none"
                />
                <button
                  type="submit"
                  className="bg-white text-[#1b1b2f] px-5 py-2.5 text-sm font-semibold cursor-pointer hover:bg-gray-100"
                >
                  Subscribe
                </button>
              </form>
            </div>

          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>
              Copyright &copy; PlazaThemes. All Right Reserved.<br />
              Design by Plazathemes.com
            </p>

          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
