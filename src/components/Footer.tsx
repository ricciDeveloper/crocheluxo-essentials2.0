import { Instagram, Facebook, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-primary">Crochê Arte</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Produtos artesanais únicos, feitos com amor e dedicação. 
              Cada peça carrega a tradição e o carinho do trabalho manual.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Links Rápidos</h4>
            <div className="space-y-2">
              <a href="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Início
              </a>
              <a href="/sobre" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Sobre Mim
              </a>
              <a href="/contato" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Contato
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Conecte-se</h4>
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
              <Button
                variant="outline"
                size="icon"
                onClick={() => window.open("mailto:contato@crochearte.com", "_blank")}
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
            <Button
              onClick={() => window.open("https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os produtos de crochê", "_blank")}
              className="w-full gradient-warm text-primary-foreground hover:shadow-warm transition-all duration-300"
            >
              Falar no WhatsApp
            </Button>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            © 2024 Crochê Arte. Feito com <Heart className="h-4 w-4 text-primary fill-current" /> e dedicação.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;