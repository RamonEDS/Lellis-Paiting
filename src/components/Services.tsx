import { Brush, Home, Hammer, Droplets, Wind } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Home,
      title: t('services.interior.title'),
      description: t('services.interior.description'),
      gradient: "from-primary/10 to-primary/5"
    },
    {
      icon: Brush,
      title: t('services.cabinet.title'),
      description: t('services.cabinet.description'),
      gradient: "from-accent/10 to-accent/5"
    },
    {
      icon: Hammer,
      title: t('services.deck.title'),
      description: t('services.deck.description'),
      gradient: "from-primary-glow/10 to-primary-glow/5"
    },
    {
      icon: Droplets,
      title: t('services.drywall.title'),
      description: t('services.drywall.description'),
      gradient: "from-secondary/10 to-secondary/5"
    },
    {
      icon: Wind,
      title: t('services.pressure.title'),
      description: t('services.pressure.description'),
      gradient: "from-accent-soft/10 to-accent-soft/5"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('services.title')}
            </h2>
            <p className="text-xl text-primary font-semibold mb-6">
              {t('services.subtitle')}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-border/40 hover:border-primary/20">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};