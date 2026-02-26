export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-xl font-medium mb-6 tracking-tight">
              ELARA
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-6">
              AI voice agent for real estate lead qualification. Built for Dubai market and beyond 
              with 24/7 multilingual support and seamless CRM integration.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="font-medium">Offices</div>
              <div>Dubai, UAE</div>
              <div>Warsaw, Poland</div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-6 text-sm font-medium">Product</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Implementation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-6 text-sm font-medium">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            UAE telecom-ready • GDPR compliant • Enterprise-grade security
          </p>
          <p className="text-xs text-muted-foreground">
            © 2026 Elara. Powered by Zenith AI.
          </p>
        </div>
      </div>
    </footer>
  );
}