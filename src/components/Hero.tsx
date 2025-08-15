import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

interface HeroProps {
  stats: {
    earned: number;
    subscribers: number;
    firms: number;
    traders: number;
  };
  scrollToSection: (sectionId: string) => void;
}

const Hero = ({ stats, scrollToSection }: HeroProps) => {
  const [animatedStats, setAnimatedStats] = useState({
    earned: 0,
    subscribers: 0,
    firms: 0,
    traders: 0,
  });

  const animateValue = (
    start: number,
    end: number,
    duration: number,
    setValue: (value: number) => void
  ) => {
    const startTime = Date.now();
    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(start + (end - start) * easeOutCubic);

      setValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  };

  useEffect(() => {
    // Start animations with different delays for staggered effect
    const delays = [0, 200, 400, 600];
    const durations = [2500, 2000, 1500, 2200];

    setTimeout(() => {
      animateValue(0, stats.earned, durations[0], (value) =>
        setAnimatedStats((prev) => ({ ...prev, earned: value }))
      );
    }, delays[0]);

    setTimeout(() => {
      animateValue(0, stats.subscribers, durations[1], (value) =>
        setAnimatedStats((prev) => ({ ...prev, subscribers: value }))
      );
    }, delays[1]);

    setTimeout(() => {
      animateValue(0, stats.firms, durations[2], (value) =>
        setAnimatedStats((prev) => ({ ...prev, firms: value }))
      );
    }, delays[2]);

    setTimeout(() => {
      animateValue(0, stats.traders, durations[3], (value) =>
        setAnimatedStats((prev) => ({ ...prev, traders: value }))
      );
    }, delays[3]);
  }, [stats]);
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(rgba(10, 22, 40, 0.8), rgba(10, 22, 40, 0.9)), url("/Her0_particles-bg.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Particles */}
      <div className="particles absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-slide-up">
            <h1
              className="text-6xl md:text-8xl font-black mb-6 glitch"
              data-text="MINDED TRADER"
            >
              MINDED TRADER
            </h1>
            <h2 className="text-xl md:text-2xl mb-6 typewriter">
              Master Trading • Conquer Prop Firms • Live Free
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-slide-up">
              From novice to funded trader - I show you the real path to trading
              freedom through live demonstrations and prop firm mastery.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8 animate-scale-bounce">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary counter">
                  ${animatedStats.earned.toLocaleString()}+
                </div>
                <div className="text-sm text-muted-foreground">
                  Earned Through Trading
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary counter">
                  {animatedStats.subscribers.toLocaleString()}+
                </div>
                <div className="text-sm text-muted-foreground">
                  YouTube Subscribers
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary counter">
                  {animatedStats.firms}
                </div>
                <div className="text-sm text-muted-foreground">
                  Prop Firms Conquered
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary counter">
                  {animatedStats.traders.toLocaleString()}+
                </div>
                <div className="text-sm text-muted-foreground">
                  Traders Funded
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection("consultation")}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-secondary text-background font-bold uppercase tracking-wider magnetic-btn neon-glow hover:scale-105 hover:shadow-2xl transform-gpu h-14 rounded-lg px-12 text-lg pulse-ring"
              >
                Start Your Trading Journey
              </button>
              <button
                onClick={() => scrollToSection("achievements")}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-card/20 backdrop-blur-sm border border-primary/30 text-foreground hover:bg-card/40 hover:border-primary/50 transition-all duration-300 h-14 rounded-lg px-12 text-lg"
              >
                View Achievements
              </button>
            </div>
          </div>

          <div className="space-y-6 animate-scale-bounce">
            <div className="relative group">
              <img
                src="/trading-setup.jpg"
                alt="Professional Trading Setup"
                className="rounded-lg shadow-2xl neon-glow transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="relative group">
              <img
                src="/motorcycle-lifestyle.jpg"
                alt="Motorcycle Lifestyle"
                className="rounded-lg shadow-2xl neon-glow transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-primary" />
      </div>
    </section>
  );
};

export default Hero;
