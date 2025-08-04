import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LanguageSelector } from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCallDialogOpen, setIsCallDialogOpen] = useState(false);

  const handleCallNumber = (number: string) => {
    window.location.href = `tel:+1${number.replace(/\D/g, '')}`;
    setIsCallDialogOpen(false);
    setIsMenuOpen(false);
  };
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { href: "#home", label: t('nav.home') },
    { href: "#about", label: t('nav.about') },
    { href: "#services", label: t('nav.services') },
    { href: "#gallery", label: t('nav.gallery') },
    { href: "#contact", label: t('nav.contact') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/89c177e8-bf7f-4fe1-90bd-38091a3ff22b.png" 
              alt="Lelis Painting LLC Logo" 
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSelector 
              currentLanguage={language} 
              onLanguageChange={setLanguage} 
            />
            <Dialog open={isCallDialogOpen} onOpenChange={setIsCallDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-gradient-to-r from-primary to-primary-soft hover:shadow-lg transition-all duration-300">
                  <Phone className="h-4 w-4 text-white" />
                  {t('hero.call')}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-center mb-4">Choose a number to call</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 gap-3">
                  <Button 
                    onClick={() => handleCallNumber("508-215-7090")}
                    className="flex items-center justify-start gap-3 p-4 h-auto bg-[#1e3a5f] hover:bg-[#15293f]"
                  >
                    <Phone className="h-5 w-5 text-white" />
                    <div className="text-left">
                      <div className="font-semibold text-white">Call</div>
                      <div className="text-sm text-white/80">(508) 215-7090</div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={() => handleCallNumber("508-596-6245")}
                    className="flex items-center justify-start gap-3 p-4 h-auto bg-[#1e3a5f] hover:bg-[#15293f]"
                  >
                    <Phone className="h-5 w-5 text-white" />
                    <div className="text-left">
                      <div className="font-semibold text-white">Call</div>
                      <div className="text-sm text-white/80">(508) 596-6245</div>
                    </div>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 md:hidden">
            <LanguageSelector 
              currentLanguage={language} 
              onLanguageChange={setLanguage} 
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5 text-foreground" /> : <Menu className="h-5 w-5 text-foreground" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/40">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Dialog open={isCallDialogOpen} onOpenChange={setIsCallDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-gradient-to-r from-primary to-primary-soft mt-4">
                    <Phone className="h-4 w-4 text-white" />
                    {t('hero.call')}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-center mb-4">Choose a number to call</DialogTitle>
                  </DialogHeader>
                  <div className="grid grid-cols-1 gap-3">
                    <Button 
                      onClick={() => handleCallNumber("508-215-7090")}
                      className="flex items-center justify-start gap-3 p-4 h-auto bg-[#1e3a5f] hover:bg-[#15293f]"
                    >
                      <Phone className="h-5 w-5 text-white" />
                      <div className="text-left">
                        <div className="font-semibold text-white">Call</div>
                        <div className="text-sm text-white/80">(508) 215-7090</div>
                      </div>
                    </Button>
                    
                    <Button 
                      onClick={() => handleCallNumber("508-596-6245")}
                      className="flex items-center justify-start gap-3 p-4 h-auto bg-[#1e3a5f] hover:bg-[#15293f]"
                    >
                      <Phone className="h-5 w-5 text-white" />
                      <div className="text-left">
                        <div className="font-semibold text-white">Call</div>
                        <div className="text-sm text-white/80">(508) 596-6245</div>
                      </div>
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};