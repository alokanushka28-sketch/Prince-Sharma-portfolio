import React, { useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import UserIcon from './components/icons/UserIcon';
import CodeIcon from './components/icons/CodeIcon';
import { Section } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.About);

  const renderSection = () => {
    switch (activeSection) {
      case Section.Projects:
        return <Projects />;
      case Section.About:
      default:
        return <About />;
    }
  };
  
  const NavButton: React.FC<{
    section: Section;
    label: string;
    icon: React.ReactNode;
  }> = ({ section, label, icon }) => {
    const isActive = activeSection === section;
    const activeClasses = 'bg-red-600 text-white';
    const inactiveClasses = 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white';
    return (
      <button
        onClick={() => setActiveSection(section)}
        className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-sans font-semibold transition-all duration-300 ease-in-out transform hover:-translate-y-1 ${isActive ? activeClasses : inactiveClasses}`}
      >
        {icon}
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 font-body">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex justify-center items-center gap-4 sm:gap-8 mb-12">
           <NavButton section={Section.About} label="About Me" icon={<UserIcon />} />
           <NavButton section={Section.Projects} label="Projects" icon={<CodeIcon />} />
        </nav>
        
        <div className="transition-opacity duration-700 ease-in-out">
          {renderSection()}
        </div>
      </main>
       <footer className="text-center py-6 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Prince Sharma. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;