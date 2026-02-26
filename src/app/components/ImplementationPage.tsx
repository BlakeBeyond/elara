// Implementation Page - Elara Implementation Process
export function ImplementationPage({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-6xl font-medium tracking-tight mb-6">
          Implementation process
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          From onboarding to go-live in 14 days. Comprehensive support to ensure 
          successful deployment and team adoption.
        </p>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Implementation Timeline */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-16">Implementation timeline</h2>
        <div className="space-y-20">
          {/* Week 1 */}
          <div>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-muted-foreground text-sm">WEEK 1</span>
              <h3 className="text-2xl font-medium tracking-tight">Discovery & Setup</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pl-16">
              <div>
                <h4 className="font-medium mb-3">Kickoff Meeting</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Requirements gathering, business process review, and success criteria definition.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Data Integration</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  CRM connection, property database sync, and calendar system integration.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Voice Training</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Custom voice personality setup and conversational script development.
                </p>
              </div>
            </div>
          </div>

          {/* Week 2 */}
          <div>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-muted-foreground text-sm">WEEK 2</span>
              <h3 className="text-2xl font-medium tracking-tight">Testing & Training</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pl-16">
              <div>
                <h4 className="font-medium mb-3">System Testing</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  End-to-end testing with your property listings, pricing scenarios, and edge cases.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Team Training</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Agent training on dashboard usage, lead handoff process, and best practices.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Go-Live Prep</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Final configurations, phone routing setup, and launch checklist completion.
                </p>
              </div>
            </div>
          </div>

          {/* Post-Launch */}
          <div>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-muted-foreground text-sm">ONGOING</span>
              <h3 className="text-2xl font-medium tracking-tight">Optimization & Support</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pl-16">
              <div>
                <h4 className="font-medium mb-3">Performance Monitoring</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Daily call quality reviews and weekly performance reports with recommendations.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Continuous Improvement</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  AI model refinement based on your specific lead patterns and conversion data.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Dedicated Support</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  24/7 technical support and dedicated account manager for strategic guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* What We Need From You */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl font-medium tracking-tight mb-8">What we need from you</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              To ensure a smooth implementation, we'll need access to a few key resources 
              and information from your team.
            </p>
          </div>
          <div className="space-y-6">
            <div className="border-l-2 border-primary pl-6">
              <h4 className="font-medium mb-2">CRM Access</h4>
              <p className="text-sm text-muted-foreground">
                API credentials or admin access to your CRM platform for integration setup.
              </p>
            </div>
            <div className="border-l-2 border-border pl-6">
              <h4 className="font-medium mb-2">Property Database</h4>
              <p className="text-sm text-muted-foreground">
                Current property listings with pricing, availability, and amenity details.
              </p>
            </div>
            <div className="border-l-2 border-border pl-6">
              <h4 className="font-medium mb-2">Sales Process</h4>
              <p className="text-sm text-muted-foreground">
                Documentation of your current lead qualification workflow and criteria.
              </p>
            </div>
            <div className="border-l-2 border-border pl-6">
              <h4 className="font-medium mb-2">Brand Guidelines</h4>
              <p className="text-sm text-muted-foreground">
                Voice tone preferences, key messaging, and any regulatory requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Support Packages */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-16">Support packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-border p-8">
            <h3 className="text-xl font-medium mb-4">Standard</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Email support with 24-hour response time and monthly performance reviews.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Email support</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Monthly reviews</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Dashboard access</span>
              </li>
            </ul>
          </div>
          <div className="border-2 border-foreground p-8">
            <div className="text-xs font-medium mb-2">RECOMMENDED</div>
            <h3 className="text-xl font-medium mb-4">Premium</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Priority support with dedicated account manager and weekly optimization calls.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>24/7 phone support</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Weekly optimization</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Account manager</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Custom reporting</span>
              </li>
            </ul>
          </div>
          <div className="border border-border p-8">
            <h3 className="text-xl font-medium mb-4">Enterprise</h3>
            <p className="text-sm text-muted-foreground mb-6">
              White-glove service with on-demand support and custom development capabilities.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>All Premium features</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Custom integrations</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Dedicated engineer</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>SLA guarantees</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-border">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-medium tracking-tight mb-6">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Schedule a call with our implementation team to discuss your specific requirements 
            and timeline.
          </p>
          <button
            onClick={onRequestDemo}
            className="px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
          >
            Schedule Implementation Call
          </button>
        </div>
      </section>

      <div className="h-24"></div>
    </div>
  );
}
