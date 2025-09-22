import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-purple rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">GT</span>
              </div>
              <span className="font-bold text-xl">GameTopup</span>
            </div>
            <p className="text-sm text-muted-foreground text-pretty">
              Platform top up game terpercaya di Indonesia dengan harga termurah dan proses tercepat.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold">Game Populer</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Mobile Legends
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  PUBG Mobile
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Free Fire
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Genshin Impact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Valorant
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold">Bantuan</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cara Top Up
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Hubungi Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold">Newsletter</h3>
            <p className="text-sm text-muted-foreground">
              Dapatkan info promo dan update terbaru langsung ke email kamu
            </p>
            <div className="flex gap-2">
              <Input placeholder="Email kamu..." className="flex-1" />
              <Button className="gradient-purple text-primary-foreground">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 GameTopup. Semua hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}
