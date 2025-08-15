const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <h3 className="text-2xl font-bold rainbow-text mb-2">MINDEDTRADER</h3>
          <p className="text-muted-foreground">
            Master Trading • Conquer Prop Firms • Live Free
          </p>
        </div>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>© 2024 MindedTrader. All rights reserved.</p>
          <p>
            Trading involves substantial risk. Past performance is not
            indicative of future results.
          </p>
          <p className="text-xs">
            This website contains affiliate links. We may earn a commission from
            qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
