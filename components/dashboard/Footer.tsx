export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 px-6 py-3">
      <div className="flex items-center justify-between text-sm text-gray-400">
        <div>
          © {new Date().getFullYear()} PT. Tape Industri Solusi
        </div>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-[#00a0e9]">Terms</a>
          <a href="#" className="hover:text-[#00a0e9]">Privacy</a>
          <a href="#" className="hover:text-[#00a0e9]">Help</a>
        </div>
      </div>
    </footer>
  );
}