import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'pt' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Our Services',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Professional Painting Services in Sarasota',
    'hero.subtitle': 'Transform your space with our expert residential and commercial painting services. Quality work, honest pricing, personal attention.',
    'hero.cta': 'Get Free Estimate',
    'hero.call': 'Call Now',
    
    // About Section
    'about.title': 'About Lelis Painting LLC',
    'about.subtitle': 'Family Business, Professional Results',
    'about.description': 'We are a family-owned business newly established in Sarasota, Florida. Originally from Massachusetts, we bring over 12 years of experience in residential and commercial painting. Our work has been widely recognized for its quality, attention to detail, and professionalism, earning us an excellent reputation throughout the Boston area. 📍We proudly serve Sarasota and surrounding areas: Bradenton, Venice, Lakewood Ranch, Siesta Key, Osprey, Nokomis, Englewood, North Port & more!',
    'about.owner': 'Marcio Lelis - Owner & Lead Painter',
    'about.owner.description': 'Even though we are a small business, we take great pride in delivering high-quality, honest, and detail-oriented work. We serve both residential and commercial clients who are looking for professional results with a personal touch.',
    'about.experience': 'Years of Experience',
    'about.projects': 'Projects Completed',
    'about.satisfaction': 'Customer Satisfaction',
    
    // Services Section
    'services.title': 'Our Services',
    'services.subtitle': 'Complete Painting Solutions',
    'services.interior.title': 'Interior & Exterior Painting',
    'services.interior.description': 'Professional painting for homes and businesses with premium quality paints and meticulous attention to detail.',
    'services.cabinet.title': 'Cabinet Painting',
    'services.cabinet.description': 'Transform your kitchen and bathrooms with our specialized cabinet painting and refinishing services.',
    'services.deck.title': 'Deck Painting & Staining',
    'services.deck.description': 'Protect and beautify your outdoor spaces with our deck painting and staining expertise.',
    'services.drywall.title': 'Drywall Repair',
    'services.drywall.description': 'Complete drywall repair and preparation services before any painting project.',
    'services.pressure.title': 'Pressure Washing',
    'services.pressure.description': 'Professional surface preparation with our pressure washing services for optimal paint adhesion.',
    
    // Features
    'features.family.title': 'Family Business',
    'features.family.description': 'Personal attention and care for every project',
    'features.bilingual.title': 'Bilingual Service',
    'features.bilingual.description': 'We speak English and Portuguese',
    'features.estimates.title': 'Free Estimates',
    'features.estimates.description': 'No obligation, transparent pricing',
    'features.flexible.title': 'Flexible Scheduling',
    'features.flexible.description': 'We work around your schedule',
    
     // Gallery Section
     'gallery.title': 'Our Work',
     'gallery.subtitle': 'See the Quality Difference',
     'gallery.viewAll': 'View All',
     'gallery.showLess': 'Show Less',
     'gallery.featuredProjects': 'Featured Projects',
     'gallery.photos': 'photos',
     'gallery.categories.all': 'All',
     'gallery.categories.interior': 'Interior',
     'gallery.categories.exterior': 'Exterior',
     'gallery.categories.cabinets': 'Cabinets',
     'gallery.categories.deck': 'Deck',
     'gallery.categories.commercial': 'Commercial',
    
    // Contact Section
    'contact.title': 'Get Your Free Estimate',
    'contact.subtitle': 'Ready to transform your space? Contact us today!',
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.service': 'Service Needed',
    'contact.form.message': 'Project Details',
    'contact.form.submit': 'Send Message',
    'contact.info.title': 'Contact Information',
    'contact.info.address': 'Sarasota, Florida',
    'contact.info.hours': 'Business Hours',
    'contact.info.weekdays': 'Monday - Friday: 8am to 5pm',
    'contact.info.saturday': 'Saturday: 9am to 5pm',
    'contact.info.sunday': 'Sunday: Closed',
    'contact.whatsapp': 'Message on WhatsApp',
    
    // Testimonials Section
    'testimonials.title': 'Client Testimonials',
    'testimonials.subtitle': 'What Our Clients Say About Us',
    'testimonials.stats.satisfaction': 'Satisfaction Rate',
    'testimonials.stats.projects': 'Projects Completed',
    'testimonials.stats.experience': 'Years of Experience',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.slogan': 'Quality Painting Services in Sarasota'
  },
  pt: {
    // Navigation
    'nav.home': 'Início',
    'nav.about': 'Sobre Nós',
    'nav.services': 'Nossos Serviços',
    'nav.gallery': 'Galeria',
    'nav.contact': 'Contato',
    
    // Hero Section
    'hero.title': 'Serviços Profissionais de Pintura em Sarasota',
    'hero.subtitle': 'Transforme seu espaço com nossos serviços especializados de pintura residencial e comercial. Trabalho de qualidade, preços honestos, atenção pessoal.',
    'hero.cta': 'Orçamento Grátis',
    'hero.call': 'Ligue Agora',
    
    // About Section
    'about.title': 'Sobre a Lelis Painting LLC',
    'about.subtitle': 'Empresa Familiar, Resultados Profissionais',
    'about.description': 'Somos uma empresa familiar recém-estabelecida em Sarasota, Flórida. Originalmente de Massachusetts, trazemos mais de 12 anos de experiência em pintura residencial e comercial. Nosso trabalho foi amplamente reconhecido por sua qualidade, atenção aos detalhes e profissionalismo, conquistando uma excelente reputação em toda a região de Boston. 📍Atendemos com orgulho Sarasota e região: Bradenton, Venice, Lakewood Ranch, Siesta Key, Osprey, Nokomis, Englewood, North Port e mais!',
    'about.owner': 'Marcio Lelis - Proprietário e Pintor Principal',
    'about.owner.description': 'Mesmo sendo uma pequena empresa, temos orgulho em entregar um trabalho de alta qualidade, honesto e detalhista. Atendemos clientes residenciais e comerciais que buscam resultados profissionais com um toque pessoal.',
    'about.experience': 'Anos de Experiência',
    'about.projects': 'Projetos Concluídos',
    'about.satisfaction': 'Satisfação do Cliente',
    
    // Services Section
    'services.title': 'Nossos Serviços',
    'services.subtitle': 'Soluções Completas em Pintura',
    'services.interior.title': 'Pintura Interna e Externa',
    'services.interior.description': 'Pintura profissional para casas e empresas com tintas de qualidade premium e atenção meticulosa aos detalhes.',
    'services.cabinet.title': 'Pintura de Armários',
    'services.cabinet.description': 'Transforme sua cozinha e banheiros com nossos serviços especializados de pintura e refinamento de armários.',
    'services.deck.title': 'Pintura e Verniz para Decks',
    'services.deck.description': 'Proteja e embeleze seus espaços externos com nossa expertise em pintura e verniz para decks.',
    'services.drywall.title': 'Reparo de Drywall',
    'services.drywall.description': 'Serviços completos de reparo e preparação de drywall antes de qualquer projeto de pintura.',
    'services.pressure.title': 'Lavagem sob Pressão',
    'services.pressure.description': 'Preparação profissional de superfícies com nossos serviços de lavagem sob pressão para aderência ideal da tinta.',
    
    // Features
    'features.family.title': 'Empresa Familiar',
    'features.family.description': 'Atenção pessoal e cuidado em cada projeto',
    'features.bilingual.title': 'Atendimento Bilíngue',
    'features.bilingual.description': 'Falamos inglês e português',
    'features.estimates.title': 'Orçamentos Grátis',
    'features.estimates.description': 'Sem compromisso, preços transparentes',
    'features.flexible.title': 'Horário Flexível',
    'features.flexible.description': 'Trabalhamos conforme sua agenda',
    
     // Gallery Section
     'gallery.title': 'Nosso Trabalho',
     'gallery.subtitle': 'Veja a Diferença da Qualidade',
     'gallery.viewAll': 'Ver Todos',
     'gallery.showLess': 'Mostrar Menos',
     'gallery.featuredProjects': 'Projetos Destacados',
     'gallery.photos': 'fotos',
     'gallery.categories.all': 'Todos',
     'gallery.categories.interior': 'Interior',
     'gallery.categories.exterior': 'Exterior',
     'gallery.categories.cabinets': 'Armários',
     'gallery.categories.deck': 'Deck',
     'gallery.categories.commercial': 'Comercial',
    
    // Contact Section
    'contact.title': 'Solicite Seu Orçamento Grátis',
    'contact.subtitle': 'Pronto para transformar seu espaço? Entre em contato hoje!',
    'contact.form.name': 'Seu Nome',
    'contact.form.email': 'Endereço de Email',
    'contact.form.phone': 'Número de Telefone',
    'contact.form.service': 'Serviço Necessário',
    'contact.form.message': 'Detalhes do Projeto',
    'contact.form.submit': 'Enviar Mensagem',
    'contact.info.title': 'Informações de Contato',
    'contact.info.address': 'Sarasota, Florida',
    'contact.info.hours': 'Horário de Funcionamento',
    'contact.info.weekdays': 'Segunda a Sexta: 8h às 17h',
    'contact.info.saturday': 'Sábado: 9h às 17h',
    'contact.info.sunday': 'Domingo: Fechado',
    'contact.whatsapp': 'Mensagem no WhatsApp',
    
    // Testimonials Section
    'testimonials.title': 'Depoimentos de Clientes',
    'testimonials.subtitle': 'O Que Nossos Clientes Dizem',
    'testimonials.stats.satisfaction': 'Taxa de Satisfação',
    'testimonials.stats.projects': 'Projetos Concluídos',
    'testimonials.stats.experience': 'Anos de Experiência',

    // Footer
    'footer.rights': 'Todos os direitos reservados.',
    'footer.slogan': 'Serviços de Pintura de Qualidade em Sarasota'
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'nav.services': 'Nuestros Servicios',
    'nav.gallery': 'Galería',
    'nav.contact': 'Contacto',
    
    // Hero Section
    'hero.title': 'Servicios Profesionales de Pintura en Sarasota',
    'hero.subtitle': 'Transforma tu espacio con nuestros servicios especializados de pintura residencial y comercial. Trabajo de calidad, precios honestos, atención personal.',
    'hero.cta': 'Presupuesto Gratis',
    'hero.call': 'Llamar Ahora',
    
    // About Section
    'about.title': 'Acerca de Lelis Painting LLC',
    'about.subtitle': 'Empresa Familiar, Resultados Profesionales',
    'about.description': 'Somos una empresa familiar recién establecida en Sarasota, Florida. Originalmente de Massachusetts, traemos más de 12 años de experiencia en pintura residencial y comercial. Nuestro trabajo ha sido ampliamente reconocido por su calidad, atención al detalle y profesionalismo, ganándonos una excelente reputación en toda el área de Boston. 📍Servimos con orgullo a Sarasota y áreas circundantes: Bradenton, Venice, Lakewood Ranch, Siesta Key, Osprey, Nokomis, Englewood, North Port ¡y más!',
    'about.owner': 'Marcio Lelis - Propietario y Pintor Principal',
    'about.owner.description': 'Aunque somos una pequeña empresa, nos enorgullecemos de entregar un trabajo de alta calidad, honesto y detallista. Atendemos a clientes residenciales y comerciales que buscan resultados profesionales con un toque personal.',
    'about.experience': 'Años de Experiencia',
    'about.projects': 'Proyectos Completados',
    'about.satisfaction': 'Satisfacción del Cliente',
    
    // Services Section
    'services.title': 'Nuestros Servicios',
    'services.subtitle': 'Soluciones Completas de Pintura',
    'services.interior.title': 'Pintura Interior y Exterior',
    'services.interior.description': 'Pintura profesional para hogares y negocios con pinturas de calidad premium y atención meticulosa a los detalles.',
    'services.cabinet.title': 'Pintura de Gabinetes',
    'services.cabinet.description': 'Transforma tu cocina y baños con nuestros servicios especializados de pintura y refinamiento de gabinetes.',
    'services.deck.title': 'Pintura y Barniz para Terrazas',
    'services.deck.description': 'Protege y embellece tus espacios exteriores con nuestra experiencia en pintura y barniz para terrazas.',
    'services.drywall.title': 'Reparación de Drywall',
    'services.drywall.description': 'Servicios completos de reparación y preparación de drywall antes de cualquier proyecto de pintura.',
    'services.pressure.title': 'Lavado a Presión',
    'services.pressure.description': 'Preparación profesional de superficies con nuestros servicios de lavado a presión para adherencia óptima de la pintura.',
    
    // Features
    'features.family.title': 'Empresa Familiar',
    'features.family.description': 'Atención personal y cuidado en cada proyecto',
    'features.bilingual.title': 'Servicio Bilingüe',
    'features.bilingual.description': 'Hablamos inglés y portugués',
    'features.estimates.title': 'Presupuestos Gratis',
    'features.estimates.description': 'Sin compromiso, precios transparentes',
    'features.flexible.title': 'Horario Flexible',
    'features.flexible.description': 'Trabajamos según tu horario',
    
     // Gallery Section
     'gallery.title': 'Nuestro Trabajo',
     'gallery.subtitle': 'Ve la Diferencia de Calidad',
     'gallery.viewAll': 'Ver Todos',
     'gallery.showLess': 'Mostrar Menos',
     'gallery.featuredProjects': 'Proyectos Destacados',
     'gallery.photos': 'fotos',
     'gallery.categories.all': 'Todos',
     'gallery.categories.interior': 'Interior',
     'gallery.categories.exterior': 'Exterior',
     'gallery.categories.cabinets': 'Gabinetes',
     'gallery.categories.deck': 'Terraza',
     'gallery.categories.commercial': 'Comercial',
    
    // Contact Section
    'contact.title': 'Obtén Tu Presupuesto Gratis',
    'contact.subtitle': '¿Listo para transformar tu espacio? ¡Contáctanos hoy!',
    'contact.form.name': 'Tu Nombre',
    'contact.form.email': 'Dirección de Email',
    'contact.form.phone': 'Número de Teléfono',
    'contact.form.service': 'Servicio Necesario',
    'contact.form.message': 'Detalles del Proyecto',
    'contact.form.submit': 'Enviar Mensaje',
    'contact.info.title': 'Información de Contacto',
    'contact.info.address': 'Sarasota, Florida',
    'contact.info.hours': 'Horario de Atención',
    'contact.info.weekdays': 'Lunes a Viernes: 8am a 5pm',
    'contact.info.saturday': 'Sábado: 9am a 5pm',
    'contact.info.sunday': 'Domingo: Cerrado',
    'contact.whatsapp': 'Mensaje en WhatsApp',
    
    // Testimonials Section
    'testimonials.title': 'Testimonios de Clientes',
    'testimonials.subtitle': 'Lo Que Dicen Nuestros Clientes',
    'testimonials.stats.satisfaction': 'Tasa de Satisfacción',
    'testimonials.stats.projects': 'Proyectos Completados',
    'testimonials.stats.experience': 'Años de Experiencia',

    // Footer
    'footer.rights': 'Todos los derechos reservados.',
    'footer.slogan': 'Servicios de Pintura de Calidad en Sarasota'
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};