import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const games = [
  {
    id: 1,
    name: "Mobile Legends",
    category: "MOBA",
    image: "/mobile-legends-bang-bang-game-logo.jpg",
    popular: true,
    minPrice: "Rp 15.000",
  },
  {
    id: 2,
    name: "PUBG Mobile",
    category: "Battle Royale",
    image: "/pubg-mobile-logo.png",
    popular: true,
    minPrice: "Rp 12.000",
  },
  {
    id: 3,
    name: "Free Fire",
    category: "Battle Royale",
    image: "/generic-battle-royale-logo.png",
    popular: true,
    minPrice: "Rp 10.000",
  },
  {
    id: 4,
    name: "Genshin Impact",
    category: "RPG",
    image: "/genshin-impact-game-logo.jpg",
    popular: false,
    minPrice: "Rp 16.000",
  },
  {
    id: 5,
    name: "Valorant",
    category: "FPS",
    image: "/valorant-logo.png",
    popular: false,
    minPrice: "Rp 20.000",
  },
  {
    id: 6,
    name: "Call of Duty Mobile",
    category: "FPS",
    image: "/cod-mobile-logo.png",
    popular: false,
    minPrice: "Rp 14.000",
  },
]

export function GameGrid() {
  return (
    <section id="games" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Game Populer Indonesia</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Pilih game favoritmu dan dapatkan item premium dengan harga terbaik
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card key={game.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative">
                <img
                  src={game.image || "/placeholder.svg"}
                  alt={game.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {game.popular && (
                  <Badge className="absolute top-3 left-3 gradient-purple text-primary-foreground">Populer</Badge>
                )}
                <Badge variant="secondary" className="absolute top-3 right-3">
                  {game.category}
                </Badge>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg text-balance">{game.name}</h3>
                    <p className="text-sm text-muted-foreground">Mulai dari {game.minPrice}</p>
                  </div>

                  <Button className="w-full gradient-purple text-primary-foreground hover:opacity-90">
                    Top Up Sekarang
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Lihat Semua Game
          </Button>
        </div>
      </div>
    </section>
  )
}
