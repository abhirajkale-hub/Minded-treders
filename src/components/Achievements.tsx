import { Trophy, TrendingUp, DollarSign } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "Consistent Profitability",
      description: "Achieved 85% win rate across 12 different prop firms",
      metric: "85% Win Rate",
      color: "text-green-500",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Risk Management",
      description: "Maximum drawdown never exceeded 3% on any account",
      metric: "< 3% Max DD",
      color: "text-blue-500",
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Trading Excellence",
      description: "Achieved highest tier funding on multiple platforms",
      metric: "$400K+ Funded",
      color: "text-yellow-500",
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-card/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 rainbow-text">
            THE PROOF IS IN THE PROFITS
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results from real trading. These achievements represent years
            of dedication, countless hours of analysis, and the relentless
            pursuit of trading excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-lg border card-3d hover:border-primary/50 transition-all duration-300"
            >
              <div className={`${achievement.color} mb-4`}>
                {achievement.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {achievement.title}
              </h3>
              <p className="text-muted-foreground mb-4">
                {achievement.description}
              </p>
              <div className={`text-2xl font-bold ${achievement.color}`}>
                {achievement.metric}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
