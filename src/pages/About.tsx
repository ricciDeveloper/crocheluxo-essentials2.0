import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, Clock } from "lucide-react";
import artisanPortrait from "@/assets/artisan-portrait.jpg";

const About = () => {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 gradient-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Minha História
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Olá! Sou apaixonada pela arte do crochê há mais de 10 anos. O que começou como um hobby 
                  se transformou em uma missão: levar para você peças únicas, feitas com todo o amor e dedicação 
                  que esta arte milenar merece.
                </p>
                <Button
                  onClick={() => window.open("https://wa.me/5511999999999?text=Olá! Gostaria de conhecer melhor o seu trabalho", "_blank")}
                  className="gradient-warm text-primary-foreground hover:shadow-warm transition-all duration-300"
                >
                  Vamos conversar?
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

        {/* Values Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nossos Valores
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Cada peça reflete nossos princípios e compromisso com a excelência artesanal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Heart,
                  title: "Feito com Amor",
                  description: "Cada ponto é dado com carinho e dedicação especial"
                },
                {
                  icon: Award,
                  title: "Qualidade Premium",
                  description: "Usamos apenas os melhores fios e materiais disponíveis"
                },
                {
                  icon: Users,
                  title: "Atendimento Pessoal",
                  description: "Relacionamento próximo e cuidadoso com cada cliente"
                },
                {
                  icon: Clock,
                  title: "Tradição",
                  description: "Técnicas tradicionais passadas de geração em geração"
                }
              ].map((value, index) => (
                <Card 
                  key={value.title} 
                  className="text-center shadow-soft hover:shadow-warm transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 gradient-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12 animate-fade-in">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Minha Jornada
                </h2>
              </div>

              <div className="space-y-8">
                <Card className="shadow-soft animate-slide-up">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                      Como tudo começou
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Aprendi crochê com minha avó quando tinha apenas 12 anos. Era nossa forma especial 
                      de passar tempo juntas, e ela sempre dizia que cada ponto carregava uma história. 
                      Durante anos, foi apenas um hobby que me trazia paz e alegria.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-soft animate-slide-up" style={{ animationDelay: "0.1s" }}>
                  <CardContent className="p-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                      A transformação em negócio
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Em 2020, durante a pandemia, comecei a criar peças para amigos e família. 
                      A receptividade foi tão calorosa que percebi que poderia transformar essa paixão 
                      em algo maior. Cada encomenda era um novo desafio e uma oportunidade de crescer.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-soft animate-slide-up" style={{ animationDelay: "0.2s" }}>
                  <CardContent className="p-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                      Hoje e o futuro
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Atualmente, cada peça é pensada especialmente para você. Meu objetivo é continuar 
                      criando produtos únicos que tragam alegria e beleza para o dia a dia das pessoas. 
                      O futuro reserva novos projetos e a expansão desta arte que tanto amo.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;