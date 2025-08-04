import { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle, Instagram, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

export const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isCallDialogOpen, setIsCallDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email content
    const emailSubject = `Contact Form - ${formData.name}`;
    const emailBody = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service || 'General inquiry'}\n\nMessage:\n${formData.message}`;
    
    // Open email client with pre-filled information
    window.location.href = `mailto:lelispainting@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    toast({
      title: "Email Client Opened!",
      description: "Please send the email from your email app.",
    });
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleWhatsApp = () => {
    const phone = "15085966245";
    const message = encodeURIComponent(`Hello! I'm interested in your painting services.\n\nName: ${formData.name}\nService: ${formData.service || 'General inquiry'}\nMessage: ${formData.message || 'Please contact me for more information.'}`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleSMS = () => {
    // Usando o primeiro número como padrão
    const phone = "15082157090";
    const message = encodeURIComponent(`Hello! I'm interested in your painting services.\n\nName: ${formData.name}\nService: ${formData.service || 'General inquiry'}\nMessage: ${formData.message || 'Please contact me for more information.'}`);
    window.location.href = `sms:+${phone}?&body=${message}`;
  };

  const services = [
    "Interior Painting",
    "Exterior Painting", 
    "Cabinet Painting",
    "Deck Staining",
    "Drywall Repair",
    "Pressure Washing",
    "Other"
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('contact.title')}
            </h2>
            <p className="text-xl text-primary font-semibold mb-6">
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-border/40 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        placeholder={t('contact.form.name')}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="border-border/40"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder={t('contact.form.email')}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="border-border/40"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        type="tel"
                        placeholder={t('contact.form.phone')}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="border-border/40"
                      />
                    </div>
                    <div>
                      <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                        <SelectTrigger className="border-border/40">
                          <SelectValue placeholder={t('contact.form.service')} />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Textarea
                      placeholder={t('contact.form.message')}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="border-border/40"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      type="submit" 
                      className="flex-1 bg-gradient-to-r from-primary to-primary-soft hover:shadow-lg gap-2"
                    >
                      <Send className="h-4 w-4" />
                      {t('contact.form.submit')}
                    </Button>
                    <Button 
                      type="button"
                      onClick={handleWhatsApp}
                      className="flex-1 bg-gradient-to-r from-accent to-accent-soft hover:shadow-lg gap-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t('contact.whatsapp')}
                    </Button>
                  </div>
                  
                  <Button 
                    type="button"
                    onClick={handleSMS}
                    className="w-full bg-gradient-to-r from-secondary to-secondary/80 hover:shadow-lg gap-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    SMS
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div>
              <Card className="border-border/40 shadow-lg mb-6">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">{t('contact.info.title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Phone</h4>
                      <p className="text-muted-foreground">(508) 215-7090</p>
                      <p className="text-muted-foreground">(508) 596-6245</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Email</h4>
                      <p className="text-muted-foreground">lelispainting@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Location</h4>
                      <p className="text-muted-foreground">{t('contact.info.address')}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <Instagram className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Instagram</h4>
                      <p className="text-muted-foreground">@lelispaintingllc</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{t('contact.info.hours')}</h4>
                      <p className="text-muted-foreground">{t('contact.info.weekdays')}</p>
                      <p className="text-muted-foreground">{t('contact.info.saturday')}</p>
                      <p className="text-muted-foreground">{t('contact.info.sunday')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Dialog open={isCallDialogOpen} onOpenChange={setIsCallDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      className="bg-gradient-to-r from-primary to-primary-soft hover:shadow-lg gap-2 h-14"
                    >
                      <Phone className="h-5 w-5" />
                      Call Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-center mb-4">Choose a number to call</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-1 gap-3">
                      <Button 
                        onClick={() => {
                          window.location.href = "tel:+15082157090";
                          setIsCallDialogOpen(false);
                        }}
                        className="flex items-center justify-start gap-3 p-4 h-auto bg-[#1e3a5f] hover:bg-[#15293f]"
                      >
                        <Phone className="h-5 w-5 text-white" />
                        <div className="text-left">
                          <div className="font-semibold text-white">Call</div>
                          <div className="text-sm text-white/80">(508) 215-7090</div>
                        </div>
                      </Button>
                      
                      <Button 
                        onClick={() => {
                          window.location.href = "tel:+15085966245";
                          setIsCallDialogOpen(false);
                        }}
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
                <Button 
                  onClick={handleWhatsApp}
                  className="bg-gradient-to-r from-accent to-accent-soft hover:shadow-lg gap-2 h-14"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};