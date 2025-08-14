import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Maria Silva",
    comment: "Produtos incríveis! A qualidade é excepcional e o atendimento é muito carinhoso. Recomendo!",
    rating: 5,
    location: "São Paulo, SP"
  },
  {
    id: 2,
    name: "Ana Costa",
    comment: "Comprei uma bolsa e me apaixonei! O acabamento é perfeito e chegou rapidinho. Já encomendei mais peças.",
    rating: 5,
    location: "Rio de Janeiro, RJ"
  },
  {
    id: 3,
    name: "Juliana Oliveira",
    comment: "Artesanato de primeira qualidade! Cada detalhe é feito com muito cuidado. Super satisfeita!",
    rating: 5,
    location: "Belo Horizonte, MG"
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A satisfação de quem escolhe nossos produtos é nossa maior recompensa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id} 
              className="shadow-soft hover:shadow-warm transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-primary fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-muted-foreground text-xs">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;