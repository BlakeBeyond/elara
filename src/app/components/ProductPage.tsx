// Product Page - Elara AI Voice Agent Features
export function ProductPage({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-6xl font-medium tracking-tight mb-6">
          Product features
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Comprehensive AI voice agent designed specifically for real estate lead qualification 
          and property inquiry management.
        </p>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Core Features */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="space-y-24">
          {/* Voice AI */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-medium tracking-tight mb-6">Natural Voice Conversations</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Advanced natural language processing enables human-like conversations about 
                property details, pricing, availability, and buyer requirements.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Context-aware responses based on property database</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Handles objections and clarifies buyer concerns naturally</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Multilingual support for international buyers</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Real-time transcription and sentiment analysis</span>
                </li>
              </ul>
            </div>
            <div className="bg-muted flex items-center justify-center p-16">
              <div className="text-center text-muted-foreground text-sm">
                Voice interaction visualization
              </div>
            </div>
          </div>

          {/* Lead Qualification */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="lg:order-2">
              <h2 className="text-3xl font-medium tracking-tight mb-6">Intelligent Lead Qualification</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Automated lead scoring system that evaluates budget, timeline, decision authority, 
                and property fit to prioritize high-intent prospects.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">BANT qualification framework (Budget, Authority, Need, Timeline)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Customizable scoring criteria for your business</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Hot lead alerts sent directly to agent mobile devices</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Historical lead data analysis and pattern recognition</span>
                </li>
              </ul>
            </div>
            <div className="bg-muted flex items-center justify-center p-16 lg:order-1">
              <div className="text-center text-muted-foreground text-sm">
                Lead scoring dashboard
              </div>
            </div>
          </div>

          {/* CRM Integration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-medium tracking-tight mb-6">Seamless CRM Integration</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Direct integration with major CRM platforms ensures all lead data, conversation 
                transcripts, and follow-up tasks sync automatically.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Salesforce, HubSpot, Zoho, and custom CRM support</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Automatic contact creation and lead status updates</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Conversation transcripts attached to contact records</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Two-way sync with property inventory and pricing</span>
                </li>
              </ul>
            </div>
            <div className="bg-muted flex items-center justify-center p-16">
              <div className="text-center text-muted-foreground text-sm">
                CRM integration diagram
              </div>
            </div>
          </div>

          {/* Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="lg:order-2">
              <h2 className="text-3xl font-medium tracking-tight mb-6">Performance Analytics</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Comprehensive analytics dashboard tracking call volume, conversion rates, 
                common objections, and agent performance metrics.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Real-time call monitoring and quality assurance</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Lead source attribution and ROI tracking</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Conversation insights and improvement recommendations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">—</span>
                  <span className="text-muted-foreground">Custom reporting and data export capabilities</span>
                </li>
              </ul>
            </div>
            <div className="bg-muted flex items-center justify-center p-16 lg:order-1">
              <div className="text-center text-muted-foreground text-sm">
                Analytics dashboard
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Additional Features */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium tracking-tight mb-16">Additional capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div>
            <h4 className="font-medium mb-3">Appointment Scheduling</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Direct calendar integration for viewing bookings and agent assignment based on availability.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">Follow-up Automation</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Scheduled callbacks, SMS reminders, and email sequences triggered automatically.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">Property Database</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Instant access to property details, availability, pricing, and amenity information.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">UAE Compliance</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Telecom-ready for UAE market with data residency options and GDPR compliance.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">Custom Branding</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Voice personality, greeting scripts, and conversational style tailored to your brand.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">WhatsApp Integration</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Seamless handoff to WhatsApp for document sharing and continued conversation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-border">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-medium tracking-tight mb-6">
            Ready to transform your lead qualification?
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Schedule a personalized demo to see Elara in action with your property listings.
          </p>
          <button
            onClick={onRequestDemo}
            className="px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
          >
            Request Demo
          </button>
        </div>
      </section>

      <div className="h-24"></div>
    </div>
  );
}
