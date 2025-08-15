import { Youtube, Instagram, MessageCircle, Send } from "lucide-react";

const Community = () => {
  const socialPlatforms = [
    {
      platform: "YouTube",
      icon: <Youtube className="h-8 w-8" />,
      followers: "45K+",
      description: "Trading tutorials & live sessions",
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      platform: "Instagram",
      icon: <Instagram className="h-8 w-8" />,
      followers: "28K+",
      description: "Lifestyle & trading motivation",
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
    },
    {
      platform: "Discord",
      icon: <MessageCircle className="h-8 w-8" />,
      followers: "5.2K+",
      description: "Live trading community",
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/10",
    },
    {
      platform: "Telegram",
      icon: <Send className="h-8 w-8" />,
      followers: "12K+",
      description: "Daily market signals",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ];

  return (
    <section id="social" className="py-20 bg-card/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 rainbow-text">
            JOIN THE COMMUNITY
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with me across all platforms for daily trading insights,
            market analysis, and behind-the-scenes content from the trading
            lifestyle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialPlatforms.map((social, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-lg border card-3d hover:border-primary/50 transition-all duration-300 text-center"
            >
              <div
                className={`${social.bgColor} ${social.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
              >
                {social.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{social.platform}</h3>
              <div className={`text-2xl font-bold ${social.color} mb-2`}>
                {social.followers}
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                {social.description}
              </p>
              <button className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Community;
