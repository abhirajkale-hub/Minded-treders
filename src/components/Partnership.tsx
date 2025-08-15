import { Calendar, Mail } from "lucide-react";

const Partnership = () => {
  const consultationFeatures = [
    "Personalized trading strategy review and optimization",
    "Custom prop firm selection and funding roadmap",
    "Risk management and psychology coaching",
    "Live trading session analysis and feedback",
  ];

  return (
    <>
      {/* Consultation Section */}
      <section id="consultation" className="py-20 bg-card/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 rainbow-text">
              ACCELERATE YOUR TRADING JOURNEY
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Get personalized 1-on-1 guidance to fast-track your path to prop
              firm funding and trading success. Limited slots available monthly.
            </p>

            <div className="p-8 md:p-12 bg-card rounded-lg border card-3d max-w-2xl mx-auto">
              <div className="text-6xl mb-6">💡</div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Individual Trading Consultation
              </h3>
              <div className="text-lg text-muted-foreground mb-6">
                60 Minutes • One-on-One
              </div>
              <div className="space-y-4 text-left mb-8">
                {consultationFeatures.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mb-4 inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-secondary text-background font-bold uppercase tracking-wider magnetic-btn neon-glow hover:scale-105 hover:shadow-2xl transform-gpu h-14 rounded-lg px-12 text-lg">
                <Calendar className="h-5 w-5 mr-2" />
                Book Your Consultation
              </button>
              <p className="text-sm text-muted-foreground">
                Investment in your trading future. Limited availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Section */}
      <section id="business" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              LET'S BUILD SOMETHING TOGETHER
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Looking for partnerships, sponsorships, or collaborations? Let's
              discuss how we can work together to create something amazing in
              the trading space.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 bg-card rounded-lg border card-3d">
                <h3 className="text-xl font-semibold mb-4">
                  Partnership Opportunities
                </h3>
                <ul className="text-left space-y-2 text-muted-foreground">
                  <li>• Brand partnerships and sponsorships</li>
                  <li>• Educational content collaborations</li>
                  <li>• Trading platform integrations</li>
                  <li>• Joint venture opportunities</li>
                </ul>
              </div>
              <div className="p-6 bg-card rounded-lg border card-3d">
                <h3 className="text-xl font-semibold mb-4">Media & Content</h3>
                <ul className="text-left space-y-2 text-muted-foreground">
                  <li>• Podcast guest appearances</li>
                  <li>• YouTube collaborations</li>
                  <li>• Trading conference speaking</li>
                  <li>• Educational series development</li>
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-secondary text-background font-bold uppercase tracking-wider magnetic-btn neon-glow hover:scale-105 hover:shadow-2xl transform-gpu h-14 rounded-lg px-12 text-lg">
                <Mail className="h-5 w-5 mr-2" />
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Partnership;
