import { BarChart3 } from 'lucide-react';

interface HeaderProps {
  currentStep?: string;
}

export default function Header({ currentStep }: HeaderProps) {
  return (
    <header className="bg-[#f5f3f0] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 rounded-full border-2 border-gray-800 flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div className="text-xs tracking-widest">
              <div className="font-semibold">BESPOKE</div>
              <div>WHISKY</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm">
            <a href="#home" className="hover:text-gray-600">Home</a>
            <a href="#about" className="hover:text-gray-600">About Us</a>
            <a href="#liquid" className="hover:text-gray-600">Liquid</a>
            <a href="#vessel" className="border-b-2 border-gray-800 pb-1 font-medium">Vessel</a>
            <a href="#packaging" className="hover:text-gray-600">Packaging</a>
            <a href="#contact" className="hover:text-gray-600">Contact Us</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
