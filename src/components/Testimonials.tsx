import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

// Fotos dos clientes estão na pasta public/lovable-uploads
const testimonials = [
  {
    name: "Robert Sullivan",
    location: "Boston, MA",
    rating: 5,

    text: "We've been working with Marcio and his team for over 5 years in Boston. Their work quality is exceptional, and their attention to detail is unmatched. They completely transformed our Victorian home, respecting all the historical details. Best painters in Massachusetts!",
    project: "Historic Home Restoration"
  },
  {
    name: "Patricia Chen",
    location: "Cambridge, MA",
    rating: 5,

    text: "Lelis Painting did an amazing job with our condo renovation. They were highly recommended by our neighbors in Cambridge, and now we know why. Their expertise with modern finishes and color selection was invaluable. Truly professional service!",
    project: "Interior Painting"
  },
  {
    name: "James O'Connor",
    location: "Brookline, MA",
    rating: 5,

    text: "Having worked with many contractors in the Boston area, I can confidently say that Marcio's team is top-tier. They painted our entire office building, working weekends to minimize business disruption. Their commercial work is outstanding!",
    project: "Commercial Painting"
  },
  {
    name: "Michael Anderson",
    location: "Sarasota, FL",
    rating: 5,

    text: "We're so glad Lelis Painting has come to Sarasota! They brought their exceptional New England quality standards to Florida. The exterior painting they did on our home is perfect - withstanding the Florida sun and rain beautifully.",
    project: "Exterior Painting"
  },
  {
    name: "Sofia Martinez",
    location: "Newton, MA",
    rating: 5,

    text: "The best cabinet painters in Massachusetts! They transformed our outdated kitchen cabinets into a modern masterpiece. Their technique and attention to detail are remarkable. The finish is absolutely perfect!",
    project: "Cabinet Painting"
  }
];

export const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-primary font-semibold mb-6">
              {t('testimonials.subtitle')}
            </p>
          </div>

          {/* Testimonials Carousel */}
                           <Carousel
                   plugins={[
                     Autoplay({
                       delay: 5000,
                     }),
                   ]}
                   opts={{
                     align: "start",
                     loop: true,
                   }}
                   className="w-full"
                 >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="border-border/40 shadow-lg">
                    <CardContent className="p-6">
                      {/* Rating Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>

                      {/* Client Info */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.location}
                        </p>
                      </div>

                      {/* Project Type */}
                      <div className="text-sm text-primary font-medium mb-2">
                        {testimonial.project}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        "{testimonial.text}"
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">{t('testimonials.stats.satisfaction')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">{t('testimonials.stats.projects')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">12+</div>
              <div className="text-muted-foreground">{t('testimonials.stats.experience')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};