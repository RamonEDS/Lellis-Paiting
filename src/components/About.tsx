import { CheckCircle, Users, Award, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const About = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Clock, number: "10+", label: t('about.experience') },
    { icon: CheckCircle, number: "500+", label: t('about.projects') },
    { icon: Award, number: "100%", label: t('about.satisfaction') },
  ];

  const features = [
    { 
      icon: Users, 
      title: t('features.family.title'), 
      description: t('features.family.description') 
    },
    { 
      icon: CheckCircle, 
      title: t('features.bilingual.title'), 
      description: t('features.bilingual.description') 
    },
    { 
      icon: Award, 
      title: t('features.estimates.title'), 
      description: t('features.estimates.description') 
    },
    { 
      icon: Clock, 
      title: t('features.flexible.title'), 
      description: t('features.flexible.description') 
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('about.title')}
            </h2>
            <p className="text-xl text-primary font-semibold mb-6">
              {t('about.subtitle')}
            </p>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.description')}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Owner Section */}
          <div className="bg-card rounded-2xl p-8 mb-16 border border-border/40 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {t('about.owner')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.description')}
                </p>
              </div>
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                  <div className="w-40 h-40 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary-foreground">ML</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-card rounded-xl p-6 border border-border/40 hover:shadow-lg transition-all duration-300 hover:border-primary/20">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};