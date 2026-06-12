const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-400">
          &copy; {new Date().getFullYear()} ElStore. All rights reserved.
        </p>
        <div className="mt-4 space-x-4">
          <a href="#" className="hover:text-white transition-colors duration-200">
            About Us
          </a>
          <a href="#" className="hover:text-white transition-colors duration-200">
            Contact
          </a>
          <a href="#" className="hover:text-white transition-colors duration-200">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;