import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TrendingUp, Zap, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 gradient-purple opacity-10"></div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
                Top Up Game
                <span className="gradient-purple bg-clip-text text-transparent"> Terpercaya</span>
                <br />
                di Indonesia
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-lg">
                Dapatkan diamond Mobile Legends, UC PUBG, Free Fire dan item game lainnya dengan harga termurah dan
                proses tercepat. Dijamin aman dan terpercaya!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gradient-purple text-primary-foreground hover:opacity-90">
                Mulai Top Up Sekarang
              </Button>
              <Button size="lg" variant="outline">
                Lihat Promo Terbaru
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium">1M+ Transaksi</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium">Proses Instan</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-purple-600" />
                </div>
                <span className="text-sm font-medium">100% Aman</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="p-6 gradient-card border-0 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Top Up Rate</span>
                  <span className="text-sm font-bold text-green-600">+150%</span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Mobile Legends</span>
                    <span className="font-medium">1,500</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>PUBG Mobile</span>
                    <span className="font-medium">1,200</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Free Fire</span>
                    <span className="font-medium">800</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Genshin Impact</span>
                    <span className="font-medium">950</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="gradient-purple h-2 rounded-full" style={{ width: "75%" }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Tingkat kepuasan pelanggan: 98%</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
