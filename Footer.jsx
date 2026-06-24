function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 py-8">
      <div className="flex flex-wrap justify-center items-center gap-6 text-gray-600 text-sm font-medium">
        <div className="hover:text-black cursor-pointer">Clause</div>
        <div className="hover:text-black cursor-pointer">For Designers</div>
        <div className="hover:text-black cursor-pointer">Hire Talent</div>
        <div className="hover:text-black cursor-pointer">Inspiration</div>
        <div className="hover:text-black cursor-pointer">Advertising</div>
        <div className="hover:text-black cursor-pointer">Blog</div>
        <div className="hover:text-black cursor-pointer">About</div>
        <div className="hover:text-black cursor-pointer">Courses</div>
        <div className="hover:text-black cursor-pointer">Support</div>
      </div>

      <div className="flex justify-center gap-6 mt-6 text-xl">
        <span className="cursor-pointer hover:scale-110 transition">
          🏠
        </span>
        <span className="cursor-pointer hover:scale-110 transition">
          🌍
        </span>
        <span className="cursor-pointer hover:scale-110 transition">
          🔗
        </span>
      </div>

      <div className="text-center text-gray-400 text-sm mt-6">
        © 2026 Clause. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;