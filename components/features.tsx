import { Card, CardContent } from "@/components/ui/card"
import { Zap, Shield, Headphones, Gift } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Proses Instan",
    description: "Top up langsung masuk ke akun game kamu dalam hitungan detik",
  },
  {
    icon: Shield,
    title: "100% Aman",
    description: "Transaksi dijamin aman dengan sistem keamanan berlapis",
  },
  {
    icon: Headphones,
    title: "Customer Service 24/7",
    description: "Tim support siap membantu kamu kapan saja melalui WhatsApp",
  },
  {
    icon: Gift,
    title: "Bonus & Promo",
    description: "Dapatkan bonus diamond dan promo menarik setiap harinya",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Kenapa Pilih GameTopup?</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Kami memberikan pelayanan terbaik untuk para gamers Indonesia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 gradient-purple rounded-lg flex items-center justify-center mx-auto">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-balance">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
