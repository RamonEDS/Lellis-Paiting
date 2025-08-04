import { MessageCircle, Phone, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

export const WhatsAppButton = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleWhatsApp = () => {
    const phone = "15082157090";
    const message = encodeURIComponent("Hello! I'm interested in your painting services. Could you provide me with more information?");
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    setIsDialogOpen(false);
  };

  const handleCall = () => {
    window.location.href = "tel:+15082157090";
    setIsDialogOpen(false);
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
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-accent to-accent-soft hover:scale-110 transition-all duration-300 shadow-xl hover:shadow-2xl text-accent-foreground"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center mb-4">Contact Us</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-3">
          <Button 
            onClick={handleEmail}
            className="flex items-center justify-start gap-3 p-4 h-auto bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Mail className="h-5 w-5" />
            <div className="text-left">
              <div className="font-semibold">Send Email</div>
              <div className="text-sm opacity-80">lelispainting@gmail.com</div>
            </div>
          </Button>
          
          <Button 
            onClick={handleSMS}
            className="flex items-center justify-start gap-3 p-4 h-auto bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            <MessageSquare className="h-5 w-5" />
            <div className="text-left">
              <div className="font-semibold">Send SMS</div>
              <div className="text-sm opacity-80">(508) 215-7090</div>
            </div>
          </Button>
          
          <Button 
            onClick={handleWhatsApp}
            className="flex items-center justify-start gap-3 p-4 h-auto bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <MessageCircle className="h-5 w-5" />
            <div className="text-left">
              <div className="font-semibold">WhatsApp</div>
              <div className="text-sm opacity-80">(508) 215-7090</div>
            </div>
          </Button>
          
          <Button 
            onClick={handleCall}
            className="flex items-center justify-start gap-3 p-4 h-auto bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Phone className="h-5 w-5" />
            <div className="text-left">
              <div className="font-semibold">Call Now</div>
              <div className="text-sm opacity-80">(508) 215-7090</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};