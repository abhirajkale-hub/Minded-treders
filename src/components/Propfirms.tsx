import { Copy, Check, ExternalLink } from "lucide-react";

interface PropfirmsProps {
  copiedCoupon: string;
  copyCoupon: (coupon: string) => void;
}

const Propfirms = ({ copiedCoupon, copyCoupon }: PropfirmsProps) => {
  const propFirms = [
    {
      name: "FTMO",
      logo: "🎯",
      description: "World's leading prop firm",
      discount: "15% OFF",
      coupon: "MINDED15",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "MyForexFunds",
      logo: "💎",
      description: "Fast payouts & scaling",
      discount: "20% OFF",
      coupon: "MINDED20",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "The5%ers",
      logo: "🚀",
      description: "High-water mark protection",
      discount: "10% OFF",
      coupon: "MINDED10",
      color: "from-purple-500 to-violet-500",
    },
    {
      name: "FundedNext",
      logo: "⚡",
      description: "Instant funding available",
      discount: "25% OFF",
      coupon: "MINDED25",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section id="propfirms" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            EXCLUSIVE PROP FIRM DISCOUNTS
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get exclusive discounts on the top prop trading firms. These are the
            same firms I've personally conquered and recommend for serious
            traders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {propFirms.map((firm, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-lg border card-3d hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${firm.color} opacity-5 animate-gradient-x`}
              ></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4 text-center">{firm.logo}</div>
                <h3 className="text-xl font-semibold mb-2 text-center">
                  {firm.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 text-center">
                  {firm.description}
                </p>
                <div className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-xs font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-8 px-3 w-full mb-4">
                  {firm.discount}
                </div>
                <div className="bg-muted/20 p-3 rounded-lg mb-4">
                  <div className="text-sm text-muted-foreground mb-1">
                    Coupon Code:
                  </div>
                  <div className="font-mono text-lg font-bold text-primary">
                    {firm.coupon}
                  </div>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => copyCoupon(firm.coupon)}
                    className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-secondary text-background hover:scale-105 h-9 rounded-md px-3"
                  >
                    {copiedCoupon === firm.coupon ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Code
                      </>
                    )}
                  </button>
                  <button className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visit {firm.name}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Propfirms;
