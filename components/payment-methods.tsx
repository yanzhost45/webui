import { Card, CardContent } from "@/components/ui/card"

const paymentMethods = [
  {
    name: "GoPay",
    image: "/gopay-logo.png",
    type: "E-Wallet",
  },
  {
    name: "OVO",
    image: "/ovo-logo.jpg",
    type: "E-Wallet",
  },
  {
    name: "DANA",
    image: "/dana-logo.jpg",
    type: "E-Wallet",
  },
  {
    name: "ShopeePay",
    image: "/shopeepay-logo.jpg",
    type: "E-Wallet",
  },
  {
    name: "Bank BCA",
    image: "/bca-bank-logo.jpg",
    type: "Bank Transfer",
  },
  {
    name: "Bank Mandiri",
    image: "/mandiri-bank-logo.jpg",
    type: "Bank Transfer",
  },
  {
    name: "Indomaret",
    image: "/indomaret-logo.jpg",
    type: "Retail",
  },
  {
    name: "Alfamart",
    image: "/alfamart-logo.jpg",
    type: "Retail",
  },
]

export function PaymentMethods() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Metode Pembayaran Lengkap</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Bayar dengan mudah menggunakan berbagai metode pembayaran yang tersedia
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {paymentMethods.map((method, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                <img src={method.image || "/placeholder.svg"} alt={method.name} className="w-16 h-10 object-contain" />
                <div>
                  <p className="font-medium text-sm">{method.name}</p>
                  <p className="text-xs text-muted-foreground">{method.type}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
