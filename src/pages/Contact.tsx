import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, Instagram, Facebook, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappMessage = `Olá! Meu nome é ${formData.name}.\n\nEmail: ${formData.email}\n\nMensagem: ${formData.message}`;
    
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
    
    toast({
      title: "Mensagem preparada!",
      description: "Você será redirecionado para o WhatsApp com sua mensagem pronta.",
    });
    
    setFormData({ name: "", email: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 gradient-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Entre em Contato
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Estou aqui para tirar suas dúvidas, receber sugestões ou conversar sobre 
                projetos especiais. Vamos criar algo único juntos!
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              
              {/* Contact Form */}
              <Card className="shadow-soft animate-slide-up">
                <CardContent className="p-8">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Envie sua mensagem
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium text-foreground">
                        Seu nome
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        placeholder="Como você gostaria de ser chamado?"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-foreground">
                        E-mail
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        placeholder="seu@email.com"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-foreground">
                        Mensagem
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="mt-1"
                        placeholder="Conte-me sobre o que você precisa, suas dúvidas ou ideias..."
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full gradient-warm text-primary-foreground hover:shadow-warm transition-all duration-300"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Enviar pelo WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <Card className="shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <MessageCircle className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold text-foreground">WhatsApp</h3>
                        <p className="text-muted-foreground text-sm">
                          A forma mais rápida de me encontrar
                        </p>
                        <Button
                          variant="link"
                          className="p-0 h-auto text-primary"
                          onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
                        >
                          (11) 99999-9999
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Mail className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold text-foreground">E-mail</h3>
                        <p className="text-muted-foreground text-sm">
                          Para projetos especiais e orçamentos
                        </p>
                        <Button
                          variant="link"
                          className="p-0 h-auto text-primary"
                          onClick={() => window.open("mailto:contato@crochearte.com", "_blank")}
                        >
                          contato@crochearte.com
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Clock className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold text-foreground">Horário de atendimento</h3>
                        <p className="text-muted-foreground text-sm">
                          Segunda a sexta: 9h às 18h
                        </p>
                        <p className="text-muted-foreground text-sm">
                          Sábado: 9h às 12h
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <MapPin className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold text-foreground">Localização</h3>
                        <p className="text-muted-foreground text-sm">
                          São Paulo - SP
                        </p>
                        <p className="text-muted-foreground text-sm">
                          Entregas em toda região metropolitana
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media */}
                <Card className="shadow-soft">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Siga-me nas redes sociais</h3>
                    <div className="flex space-x-4">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => window.open("https://instagram.com/crochearte", "_blank")}
                      >
                        <Instagram className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => window.open("https://facebook.com/crochearte", "_blank")}
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-muted-foreground text-sm mt-3">
                      Acompanhe os bastidores do meu trabalho e veja as novidades!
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

export default Contact;