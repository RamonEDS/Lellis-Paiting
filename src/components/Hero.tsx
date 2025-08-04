import { ArrowRight, Phone, Paintbrush, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

export const Hero = () => {
  const { t } = useLanguage();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleWhatsApp = () => {
    const phone = "15085966245";
    const message = encodeURIComponent("Hello! I'm interested in your painting services. Could you provide me with more information?");
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    setIsDialogOpen(false);
  };

  const [isCallDialogOpen, setIsCallDialogOpen] = useState(false);

  const handleCall = () => {
    setIsCallDialogOpen(true);
  };

  const handleCallNumber = (number: string) => {
    window.location.href = `tel:+1${number.replace(/\D/g, '')}`;
    setIsCallDialogOpen(false);
  };

  const handleEmail = () => {
    const subject = encodeURIComponent("Free Estimate Request - Painting Services");
    const body = encodeURIComponent("Hello,\n\nI'm interested in getting a free estimate for painting services.\n\nPlease contact me to discuss my project.\n\nThank you!");
    window.location.href = `mailto:lelispainting@gmail.com?subject=${subject}&body=${body}`;
    setIsDialogOpen(false);
  };

  const handleSMS = () => {
    const message = encodeURIComponent("Hi! I'm interested in a free painting estimate. Could you please contact me?");
    window.location.href = `sms:+15082157090?body=${message}`;
    setIsDialogOpen(false);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/cc4ce363-ca89-42a9-a691-eef4e07948ba.png" 
          alt="Lelis Painting Logo Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed text-primary-foreground/90">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent-soft text-accent-foreground gap-2 text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  {t('hero.cta')}
                  <ArrowRight className="h-5 w-5 text-white" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-center mb-4">Get Your Free Estimate</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 gap-3">
                  <Button 
                    onClick={handleEmail}
                    className="flex items-center justify-start gap-3 p-4 h-auto bg-primary hover:bg-primary/90"
                  >
                    <Mail className="h-5 w-5 text-white" />
                    <div className="text-left">
                      <div className="font-semibold text-white">Send Email</div>
                      <div className="text-sm text-white/80">lelispainting@gmail.com</div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={handleSMS}
                    className="flex items-center justify-start gap-3 p-4 h-auto bg-green-600 hover:bg-green-700"
                  >
                    <MessageSquare className="h-5 w-5 text-white" />
                    <div className="text-left">
                      <div className="font-semibold text-white">Send SMS</div>
                      <div className="text-sm text-white/80">
                        (508) 215-7090
                        <br />
                        (508) 596-6245
                      </div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={handleWhatsApp}
                    className="flex items-center justify-start gap-3 p-4 h-auto bg-green-500 hover:bg-green-600"
                  >
                    <MessageSquare className="h-5 w-5 text-white" />
                    <div className="text-left">
                      <div className="font-semibold text-white">WhatsApp</div>
                      <div className="text-sm text-white/80">
                        (508) 215-7090
                        <br />
                        (508) 596-6245
                      </div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={handleCall}
                    className="flex items-center justify-start gap-3 p-4 h-auto bg-[#1e3a5f] hover:bg-[#15293f]"
                  >
                    <Phone className="h-5 w-5 text-white" />
                    <div className="text-left">
                      <div className="font-semibold text-white">Call Now</div>
                      <div className="text-sm text-white/80">
                        (508) 215-7090
                        <br />
                        (508) 596-6245
                      </div>
                    </div>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            
            <Dialog open={isCallDialogOpen} onOpenChange={setIsCallDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  variant="outline-blue" 
                  className="gap-2 text-lg px-8 py-6"
                >
                  <Phone className="h-5 w-5 text-white" />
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

          {/* Contact Info */}
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center text-primary-foreground/80">
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-white" />
                <span>(508) 215-7090</span>
              </div>
              <div className="flex items-center gap-2 ml-6">
                <span>(508) 596-6245</span>
              </div>
            </div>
            <div className="hidden sm:block w-1 h-4 bg-primary-foreground/30 rounded-full"></div>
            <div className="flex items-center gap-2">
              <span>📧</span>
              <span>lelispainting@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Paintbrush className="h-8 w-8 text-primary-foreground/70" />
      </div>
    </section>
  );
};