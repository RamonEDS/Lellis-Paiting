import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";

export const Gallery = () => {
  const { t } = useLanguage();
  const [featuredSelectedImage, setFeaturedSelectedImage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isExpanded, setIsExpanded] = useState(false);

  const allImages = [
    // Interior Painting
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08.jpeg", alt: "Interior Living Room Painting", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (1).jpeg", alt: "Interior Bedroom Paint Job", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (2).jpeg", alt: "Interior Dining Room", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (3).jpeg", alt: "Interior Hallway Painting", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (4).jpeg", alt: "Interior Office Space", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (5).jpeg", alt: "Interior Kitchen Walls", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (6).jpeg", alt: "Interior Basement Paint", category: "Interior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.08 (7).jpeg", alt: "Interior Bathroom Painting", category: "Interior" },
    
    // Exterior Painting
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09.jpeg", alt: "Exterior House Front", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (1).jpeg", alt: "Exterior House Side", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (2).jpeg", alt: "Exterior Back of House", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (3).jpeg", alt: "Exterior Siding Paint", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (4).jpeg", alt: "Exterior Trim Work", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (5).jpeg", alt: "Exterior Garage Paint", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (6).jpeg", alt: "Exterior Porch Painting", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (7).jpeg", alt: "Exterior Window Frames", category: "Exterior" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.09 (8).jpeg", alt: "Exterior Door Paint", category: "Exterior" },
    
    // Cabinet Painting
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10.jpeg", alt: "Kitchen Cabinet Refinishing", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (1).jpeg", alt: "Bathroom Cabinet Paint", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (2).jpeg", alt: "Custom Cabinet Work", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (3).jpeg", alt: "Cabinet Door Painting", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (4).jpeg", alt: "Kitchen Island Paint", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (5).jpeg", alt: "Built-in Cabinet Paint", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (6).jpeg", alt: "Laundry Room Cabinets", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (7).jpeg", alt: "Office Cabinet Painting", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (8).jpeg", alt: "Entertainment Center Paint", category: "Cabinets" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.10 (9).jpeg", alt: "Pantry Cabinet Work", category: "Cabinets" },
    
    // Deck & Staining
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11.jpeg", alt: "Deck Staining Project", category: "Deck" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11 (1).jpeg", alt: "Fence Staining", category: "Deck" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11 (2).jpeg", alt: "Deck Refinishing", category: "Deck" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11 (3).jpeg", alt: "Patio Deck Stain", category: "Deck" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11 (4).jpeg", alt: "Wooden Deck Restoration", category: "Deck" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11 (5).jpeg", alt: "Deck Railing Stain", category: "Deck" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.11 (8).jpeg", alt: "Outdoor Wood Staining", category: "Deck" },
    
    // Commercial & Special Projects
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.12.jpeg", alt: "Commercial Building Paint", category: "Commercial" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.12 (1).jpeg", alt: "Office Space Painting", category: "Commercial" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.12 (2).jpeg", alt: "Retail Store Paint", category: "Commercial" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.12 (3).jpeg", alt: "Restaurant Interior Paint", category: "Commercial" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.12 (4).jpeg", alt: "Commercial Exterior", category: "Commercial" },
    { src: "/lovable-uploads/WhatsApp Image 2025-08-03 at 16.06.12 (5).jpeg", alt: "Warehouse Painting", category: "Commercial" }
  ];

  
  const filteredImages = selectedCategory === "all" 
    ? allImages 
    : allImages.filter(img => img.category.toLowerCase() === selectedCategory);

  const displayedImages = isExpanded ? filteredImages : filteredImages.slice(0, 4);
  const [currentPage, setCurrentPage] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const imagesPerPage = 4;

  const totalPages = Math.ceil(filteredImages.length / imagesPerPage);
  const currentImages = isExpanded 
    ? filteredImages 
    : filteredImages.slice(currentPage * imagesPerPage, (currentPage + 1) * imagesPerPage);

  // Auto-play functionality
  useEffect(() => {
    if (!isExpanded && isAutoPlaying && totalPages > 1) {
      const interval = setInterval(() => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
      }, 4000); // Change every 4 seconds
      
      return () => clearInterval(interval);
    }
  }, [totalPages, isExpanded, isAutoPlaying]);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
    setIsAutoPlaying(false); // Stop auto-play when user interacts
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    setIsAutoPlaying(false); // Stop auto-play when user interacts
  };

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('gallery.title')}
            </h2>
            <p className="text-xl text-primary font-semibold mb-6">
              {t('gallery.subtitle')}
            </p>
          </div>


          {!isExpanded ? (
            /* Grid View - 4 images */
            <div 
              className="relative mb-8"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {currentImages.map((image, index) => (
                  <Dialog key={index}>
                    <DialogTrigger asChild>
                      <div className="group relative overflow-hidden rounded-xl cursor-pointer bg-card border border-border/40 hover:shadow-xl transition-all duration-300 aspect-square">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex items-center justify-end text-primary-foreground">
                              <Eye className="h-5 w-5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                      <div className="relative">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                        />
                        <div className="absolute bottom-4 left-4 right-4 flex justify-end items-center">
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>

              {/* Navigation Arrows */}
              {totalPages > 1 && (
                <>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevPage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background z-10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextPage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background z-10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}

              {/* Dots Indicator */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-6 space-x-2">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentPage(index);
                        setIsAutoPlaying(false);
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentPage ? 'bg-primary scale-125' : 'bg-muted-foreground/30'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Ver Todos Button */}
              <div className="text-center mt-8">
                <Button
                  onClick={() => setIsExpanded(true)}
                  size="lg"
                  className="px-8 py-3 text-lg hover-scale"
                >
                  {t('gallery.viewAll')} ({filteredImages.length} {t('gallery.photos')})
                </Button>
              </div>
            </div>
          ) : (
            /* Expanded Grid View */
            <div className="animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {filteredImages.map((image, index) => (
                  <Dialog key={index}>
                    <DialogTrigger asChild>
                      <div className="group relative overflow-hidden rounded-xl cursor-pointer bg-card border border-border/40 hover:shadow-xl transition-all duration-300">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex items-center justify-end text-primary-foreground">
                              <Eye className="h-5 w-5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                      <div className="relative">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                        />
                        <div className="absolute bottom-4 left-4 right-4 flex justify-end items-center">
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
              
              {/* Collapse Button */}
              <div className="text-center">
                <Button
                  onClick={() => {
                    setIsExpanded(false);
                    setCurrentPage(0);
                  }}
                  variant="outline"
                  size="lg"
                  className="px-8 py-3 text-lg hover-scale"
                >
                  {t('gallery.showLess')}
                </Button>
              </div>
            </div>
          )}

          {/* Featured Project Carousel - Only show when not expanded */}
          {!isExpanded && (
            <div className="bg-card rounded-2xl p-8 border border-border/40 shadow-lg">
              <h3 className="text-2xl font-bold text-center text-foreground mb-8">{t('gallery.featuredProjects')}</h3>
              <div className="relative">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={currentImages[featuredSelectedImage]?.src}
                    alt={currentImages[featuredSelectedImage]?.alt}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent">
                  </div>
                </div>
                
                {/* Navigation */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFeaturedSelectedImage((prev) => (prev + 1) % currentImages.length)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFeaturedSelectedImage((prev) => (prev - 1 + currentImages.length) % currentImages.length)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center mt-6 space-x-2">
                {currentImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setFeaturedSelectedImage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === featuredSelectedImage ? 'bg-primary scale-125' : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};