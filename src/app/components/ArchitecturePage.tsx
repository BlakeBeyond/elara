// Architecture Page - Elara System Architecture
export function ArchitecturePage({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-6xl font-medium tracking-tight mb-6">
          System architecture
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Enterprise-grade infrastructure designed for reliability, scalability, 
          and seamless integration with your existing systems.
        </p>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Architecture Overview */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl font-medium tracking-tight mb-8">Built for scale</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Elara's architecture is designed to handle thousands of concurrent calls 
              while maintaining sub-second response times and 99.9% uptime.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every component is redundant, monitored, and automatically scales based 
              on demand. Your leads never go unanswered, regardless of call volume.
            </p>
          </div>
          <div className="bg-muted flex items-center justify-center p-16">
            <div className="text-center text-muted-foreground text-sm">
              System architecture diagram
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Technical Components */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-16">Core components</h2>
        <div className="space-y-20">
          {/* Voice Engine */}
          <div>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-muted-foreground text-sm">01</span>
              <h3 className="text-2xl font-medium tracking-tight">Voice AI Engine</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pl-16">
              <div>
                <h4 className="font-medium mb-3">Speech Recognition</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Advanced ASR supporting multiple accents and languages with 95%+ accuracy 
                  in real-world conditions.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Natural Language</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Intent recognition, entity extraction, and context management for 
                  natural conversational flow.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Voice Synthesis</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Human-like voice generation with emotion, tone, and pace adjusted 
                  for professional real estate interactions.
                </p>
              </div>
            </div>
          </div>

          {/* Data Layer */}
          <div>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-muted-foreground text-sm">02</span>
              <h3 className="text-2xl font-medium tracking-tight">Integration Layer</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pl-16">
              <div>
                <h4 className="font-medium mb-3">CRM Connectors</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pre-built integrations with Salesforce, HubSpot, Zoho, and custom 
                  REST/GraphQL APIs.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Property Data</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Real-time sync with your property database, pricing updates, and 
                  availability management.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Calendar Systems</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Google Calendar, Outlook, and custom calendar API integration for 
                  viewing bookings.
                </p>
              </div>
            </div>
          </div>

          {/* Intelligence */}
          <div>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-muted-foreground text-sm">03</span>
              <h3 className="text-2xl font-medium tracking-tight">Intelligence Engine</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pl-16">
              <div>
                <h4 className="font-medium mb-3">Lead Scoring</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Machine learning models trained on your historical data to predict 
                  conversion probability.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Sentiment Analysis</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Real-time emotion detection and engagement level tracking throughout 
                  conversations.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-3">Pattern Recognition</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Identifies common objections, buyer preferences, and optimal 
                  conversation paths.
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

      {/* Security & Compliance */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-16">Security & compliance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h4 className="font-medium mb-3">Data Encryption</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              End-to-end encryption for all voice data and lead information in transit and at rest.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">UAE Telecom Ready</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Compliant with UAE telecommunications regulations and data residency requirements.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">GDPR Compliant</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Full compliance with GDPR including data portability and right to deletion.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">SOC 2 Type II</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Enterprise-grade security controls and regular third-party audits.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Infrastructure */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-8">Infrastructure highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="border-l-2 border-primary pl-6">
            <div className="text-3xl font-medium mb-2">99.9%</div>
            <h4 className="font-medium mb-2">Uptime SLA</h4>
            <p className="text-sm text-muted-foreground">
              Guaranteed availability with automatic failover and redundancy.
            </p>
          </div>
          <div className="border-l-2 border-border pl-6">
            <div className="text-3xl font-medium mb-2">&lt;500ms</div>
            <h4 className="font-medium mb-2">Response Time</h4>
            <p className="text-sm text-muted-foreground">
              Sub-second latency for natural conversation flow.
            </p>
          </div>
          <div className="border-l-2 border-border pl-6">
            <div className="text-3xl font-medium mb-2">Global</div>
            <h4 className="font-medium mb-2">CDN Network</h4>
            <p className="text-sm text-muted-foreground">
              Low-latency voice delivery from edge locations worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-border">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-medium tracking-tight mb-6">
            Technical integration support
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Our team provides full implementation support including API documentation, 
            webhook configuration, and custom integration development.
          </p>
          <button
            onClick={onRequestDemo}
            className="px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
          >
            Speak with Solutions Team
          </button>
        </div>
      </section>

      <div className="h-24"></div>
    </div>
  );
}
