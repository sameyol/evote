
function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-blue-800 text-white py-6 md:py-8 text-center text-xs sm:text-sm">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {currentYear} e-VoteNigeria. All rights reserved.</p>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6">
          <a href="/privacy" className="hover:text-blue-200 transition-colors">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-blue-200 transition-colors">
            Terms of Service
          </a>
          <a href="/contact" className="hover:text-blue-200 transition-colors">
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
