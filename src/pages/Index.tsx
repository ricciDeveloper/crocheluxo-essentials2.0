import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCarousel from "@/components/ProductCarousel";
import Testimonials from "@/components/Testimonials";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Heart, Award, Truck } from "lucide-react";
import heroImage from "@/assets/hero-crochet.jpg";
import artisanPortrait from "@/assets/artisan-portrait.jpg";

const Index = () => {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Produtos artesanais de crochê"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/40"></div>
          </div>
          
          <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
              Arte em Crochê
            </h1>
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up">
              Produtos artesanais únicos, feitos com amor e dedicação. 
              Cada peça carrega a tradição e o carinho do trabalho manual.
            </p>
            <Button
              size="lg"
              onClick={() => window.open("https://wa.me/5511999999999?text=Olá! Gostaria de conhecer os produtos de crochê", "_blank")}
              className="gradient-warm text-primary-foreground hover:shadow-warm transition-all duration-300 text-lg px-8 py-4 animate-scale-in"
            >
              <MessageCircle className="h-5 w-5 mr-3" />
              Falar no WhatsApp
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Feito com Amor",
                  description: "Cada peça é criada com dedicação e carinho especial"
                },
                {
                  icon: Award,
                  title: "Qualidade Artesanal",
                  description: "Materiais premium e técnicas tradicionais"
                },
                {
                  icon: Truck,
                  title: "Entrega Rápida",
                  description: "Enviamos para todo Brasil com segurança"
                }
              ].map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="text-center shadow-soft hover:shadow-warm transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Products Carousel */}
        <ProductCarousel />

        {/* About Preview */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div className="animate-fade-in">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Conheça Minha História
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Há mais de 10 anos, transformo fios em peças únicas que carregam todo o amor 
                  pela arte do crochê. Cada criação é pensada especialmente para trazer beleza 
                  e aconchego para o seu dia a dia.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Aprendi com minha avó que cada ponto tem uma história, e hoje continuo essa 
                  tradição criando produtos que conectam pessoas através da arte artesanal.
                </p>
                <Button
                  variant="outline"
                  onClick={() => window.location.href = "/sobre"}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Leia minha história completa
                </Button>
              </div>
              <div className="animate-scale-in">
                <img
                  src={artisanPortrait}
                  alt="Artesã trabalhando com crochê"
                  className="rounded-2xl shadow-warm w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* CTA Section */}
        <section className="py-16 gradient-warm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto animate-fade-in">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Pronta para criar algo especial?
              </h2>
              <p className="text-primary-foreground/90 text-lg mb-8 leading-relaxed">
                Entre em contato e vamos conversar sobre o produto dos seus sonhos. 
                Cada encomenda é uma nova oportunidade de criar algo único e especial.
              </p>
              <Button
                size="lg"
                onClick={() => window.open("https://wa.me/5511999999999?text=Olá! Gostaria de fazer uma encomenda especial", "_blank")}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all duration-300 text-lg px-8 py-4"
              >
                <MessageCircle className="h-5 w-5 mr-3" />
                Fazer Encomenda
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Index;
