import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/lovable-uploads/89c177e8-bf7f-4fe1-90bd-38091a3ff22b.png" 
                  alt="Lelis Painting LLC Logo" 
                  className="h-8 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-secondary-foreground/80 mb-4">
                {t('footer.slogan')}
              </p>
              <p className="text-sm text-secondary-foreground/60">
                © 2025 Lelis Painting LLC. {t('footer.rights')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <nav className="space-y-2">
                <a href="#home" className="block text-secondary-foreground/80 hover:text-accent transition-colors">
                  {t('nav.home')}
                </a>
                <a href="#about" className="block text-secondary-foreground/80 hover:text-accent transition-colors">
                  {t('nav.about')}
                </a>
                <a href="#services" className="block text-secondary-foreground/80 hover:text-accent transition-colors">
                  {t('nav.services')}
                </a>
                <a href="#gallery" className="block text-secondary-foreground/80 hover:text-accent transition-colors">
                  {t('nav.gallery')}
                </a>
                <a href="#contact" className="block text-secondary-foreground/80 hover:text-accent transition-colors">
                  {t('nav.contact')}
                </a>
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex flex-col space-y-1">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-white" />
                    <span className="text-secondary-foreground/80">(508) 215-7090</span>
                  </div>
                  <div className="flex items-center space-x-3 ml-7">
                    <span className="text-secondary-foreground/80">(508) 596-6245</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-white" />
                  <span className="text-secondary-foreground/80">lelispainting@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-white" />
                  <span className="text-secondary-foreground/80">Sarasota, Florida</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Instagram className="h-4 w-4 text-white" />
                  <span className="text-secondary-foreground/80">@lelispaintingllc</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-secondary-foreground/60 text-sm">
              Professional painting services in Sarasota, Florida • Licensed & Insured
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};