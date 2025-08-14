import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

// Import images
import crocheBag from "@/assets/crochet-bag.jpg";
import crocheCrop from "@/assets/crochet-crop.jpg";
import crocheBlouse from "@/assets/crochet-blouse.jpg";
import crocheRug from "@/assets/crochet-rug.jpg";

const products = [
  {
    id: 1,
    name: "Bolsa Artesanal",
    description: "Bolsa de crochê feita à mão com fios de alta qualidade. Perfeita para o dia a dia.",
    image: crocheBag,
    category: "Bolsas"
  },
  {
    id: 2,
    name: "Cropped Delicado",
    description: "Top cropped em crochê com detalhes únicos. Ideal para ocasiões especiais.",
    image: crocheCrop,
    category: "Roupas"
  },
  {
    id: 3,
    name: "Blusa Elegante",
    description: "Blusa de crochê com acabamento impecável. Conforto e estilo em uma peça.",
    image: crocheBlouse,
    category: "Roupas"
  },
  {
    id: 4,
    name: "Tapete Aconchegante",
    description: "Tapete de crochê com padrões únicos. Traz aconchego para qualquer ambiente.",
    image: crocheRug,
    category: "Casa"
  }
];

const ProductCarousel = () => {
  const handleWhatsAppClick = (productName: string) => {
    const message = `Olá! Tenho interesse no produto: ${productName}. Gostaria de saber mais detalhes!`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className="py-16 bg-gradient-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos Produtos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cada peça é cuidadosamente criada à mão, carregando todo o amor e dedicação 
            da arte do crochê tradicional.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {products.map((product, index) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="group hover:shadow-warm transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CardContent className="p-0">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-3 py-1 text-xs font-medium bg-primary/90 text-primary-foreground rounded-full">
                            {product.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                          {product.name}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                          {product.description}
                        </p>
                        <Button
                          onClick={() => handleWhatsAppClick(product.name)}
                          className="w-full gradient-warm text-primary-foreground hover:shadow-warm transition-all duration-300 group"
                        >
                          <MessageCircle className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                          Tenho Interesse
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default ProductCarousel;