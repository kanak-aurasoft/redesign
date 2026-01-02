interface HeaderProps {
  currentStep?: string;
}

export default function Header({ currentStep }: HeaderProps) {
  const getActiveNav = () => {
    if (currentStep === 'vessel') return 'vessel';
    if (currentStep === 'design') return 'packaging';
    return 'home';
  };

  const activeNav = getActiveNav();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center bg-white">
              <div className="text-xs font-bold tracking-tight">
                <div className="leading-tight">B</div>
                <div className="leading-tight">W</div>
              </div>
            </div>
            <div className="text-xs tracking-[0.15em] uppercase font-semibold">
              <div>BESPOKE</div>
              <div>SCOTCH WHISKY</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#home" className={`pb-1 ${activeNav === 'home' ? 'border-b-2 border-gray-900' : 'hover:text-gray-600'}`}>Home</a>
            <a href="#about" className="hover:text-gray-600">About Us</a>
            <a href="#liquid" className="hover:text-gray-600">Liquid</a>
            <a href="#vessel" className={`pb-1 ${activeNav === 'vessel' ? 'border-b-2 border-gray-900' : 'hover:text-gray-600'}`}>Vessel</a>
            <a href="#packaging" className={`pb-1 ${activeNav === 'packaging' ? 'border-b-2 border-gray-900' : 'hover:text-gray-600'}`}>Packaging</a>
            <a href="#contact" className="hover:text-gray-600">Contact Us</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
