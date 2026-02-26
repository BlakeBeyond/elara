import foundersImage from "@/assets/6830e5e35e0227e00c69a43b67bdf3d5b2ce0397.png";

// Elara - AI Voice Agent for Real Estate
export function HomePage({ onNavigate, onRequestDemo }: { onNavigate: (page: string) => void; onRequestDemo: () => void }) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-7xl font-medium tracking-tight mb-8 leading-tight">
              Elara — AI Voice Agent for Real Estate
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed mb-10">
              Automated voice qualification, intelligent scoring, and real-time CRM integration.
            </p>
            <div className="flex gap-4">
              <button
                onClick={onRequestDemo}
                className="px-8 py-4 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
              >
                Request Demo
              </button>
              <button
                onClick={() => {
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 text-foreground hover:text-primary transition-colors"
              >
                See How It Works →
              </button>
            </div>
          </div>

          {/* Hero Visual - Call Interface Mockup */}
          <div className="bg-card border border-border p-8">
            <div className="space-y-6">
              {/* Live Call Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Live Call — 00:47</span>
                </div>
                <span className="text-xs text-muted-foreground">+971 50 XXX XXXX</span>
              </div>

              {/* Transcript */}
              <div className="space-y-3 text-sm">
                <div className="bg-muted p-3">
                  <span className="text-xs text-muted-foreground">Elara:</span>
                  <p className="mt-1">Hello! I understand you're interested in properties in Dubai. What type of property are you looking for?</p>
                </div>
                <div className="bg-primary/10 p-3">
                  <span className="text-xs text-muted-foreground">Caller:</span>
                  <p className="mt-1">I'm looking for a 2-bedroom apartment, preferably in Downtown or Marina area.</p>
                </div>
              </div>

              {/* Extracted Data */}
              <div className="pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground mb-3">EXTRACTED DATA</div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Budget:</span>
                    <span className="ml-2 font-medium">AED 1.5M - 2M</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Timeline:</span>
                    <span className="ml-2 font-medium">3-6 months</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <span className="ml-2 font-medium">Downtown, Marina</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Property Type:</span>
                    <span className="ml-2 font-medium">2BR Apartment</span>
                  </div>
                </div>
              </div>

              {/* Lead Score */}
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Lead Score:</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-muted">
                    <div className="w-4/5 h-full bg-primary"></div>
                  </div>
                  <span className="text-sm font-medium">87/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Product Overview */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Product Overview</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Elara is an AI-powered voice agent designed to handle property inquiries, qualify leads through 
            natural conversation, and automatically sync structured data to your CRM in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="w-12 h-12 border-2 border-primary mb-6 flex items-center justify-center">
              <span className="text-primary text-xl">01</span>
            </div>
            <h3 className="text-xl font-medium mb-4">Voice Automation</h3>
            <p className="text-muted-foreground leading-relaxed">
              Natural language conversations that handle inquiries, answer questions, and qualify intent 
              without human intervention.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 border-2 border-border mb-6 flex items-center justify-center">
              <span className="text-foreground text-xl">02</span>
            </div>
            <h3 className="text-xl font-medium mb-4">Intelligent Scoring</h3>
            <p className="text-muted-foreground leading-relaxed">
              Automatic lead qualification using budget, timeline, authority, and intent signals extracted 
              during conversation.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 border-2 border-border mb-6 flex items-center justify-center">
              <span className="text-foreground text-xl">03</span>
            </div>
            <h3 className="text-xl font-medium mb-4">CRM Integration</h3>
            <p className="text-muted-foreground leading-relaxed">
              Real-time data synchronization with Salesforce, HubSpot, Zoho, and custom CRMs via API webhooks.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* How It Works - System Flow */}
      <section id="how-it-works" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">How Elara Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Four-stage pipeline from initial contact to qualified lead in your CRM
          </p>
        </div>

        {/* System Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {/* Step 1 */}
          <div className="relative">
            <div className="bg-card border-2 border-primary p-8 h-full">
              <div className="text-4xl font-medium mb-4 text-primary">01</div>
              <h3 className="text-lg font-medium mb-3">Lead Source Input</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Incoming calls from web forms, CRM triggers, paid ads, or direct inquiries
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div>• Website forms</div>
                <div>• CRM database</div>
                <div>• Advertising campaigns</div>
                <div>• Direct phone calls</div>
              </div>
            </div>
            {/* Arrow */}
            <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r-2 border-t-2 border-border rotate-45"></div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <div className="bg-card border-2 border-border p-8 h-full">
              <div className="text-4xl font-medium mb-4">02</div>
              <h3 className="text-lg font-medium mb-3">AI Voice Engine</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Natural conversation with multi-accent recognition and adaptive dialogue logic
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div>• Speech recognition (ASR)</div>
                <div>• Intent classification</div>
                <div>• Contextual responses</div>
                <div>• Multi-language support</div>
              </div>
            </div>
            <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r-2 border-t-2 border-border rotate-45"></div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative">
            <div className="bg-card border-2 border-border p-8 h-full">
              <div className="text-4xl font-medium mb-4">03</div>
              <h3 className="text-lg font-medium mb-3">Data Extraction & Scoring</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Real-time structuring of conversation data and lead quality assessment
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div>• Budget detection</div>
                <div>• Timeline parsing</div>
                <div>• Location identification</div>
                <div>• Lead scoring (0-100)</div>
              </div>
            </div>
            <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r-2 border-t-2 border-border rotate-45"></div>
            </div>
          </div>

          {/* Step 4 */}
          <div>
            <div className="bg-card border-2 border-border p-8 h-full">
              <div className="text-4xl font-medium mb-4">04</div>
              <h3 className="text-lg font-medium mb-3">CRM Sync & Routing</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Automatic CRM updates and intelligent agent assignment based on lead quality
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div>• Real-time CRM sync</div>
                <div>• VIP lead routing</div>
                <div>• Agent assignment</div>
                <div>• Follow-up triggers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Technical Architecture */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Technical Architecture</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Enterprise-grade infrastructure designed for scale, reliability, and seamless integration
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="bg-card border border-border p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Input Layer */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-muted-foreground mb-6">INPUT LAYER</div>
              <div className="border border-border p-4 bg-background">
                <div className="text-sm font-medium mb-2">Lead Sources</div>
                <div className="text-xs text-muted-foreground">Web / CRM / Ads</div>
              </div>
              <div className="border border-border p-4 bg-background">
                <div className="text-sm font-medium mb-2">Phone System</div>
                <div className="text-xs text-muted-foreground">VoIP / Telephony</div>
              </div>
              <div className="border border-border p-4 bg-background">
                <div className="text-sm font-medium mb-2">API Endpoints</div>
                <div className="text-xs text-muted-foreground">REST / Webhooks</div>
              </div>
            </div>

            {/* Processing Layer */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-muted-foreground mb-6">PROCESSING LAYER</div>
              <div className="border-2 border-primary p-4 bg-primary/5">
                <div className="text-sm font-medium mb-2">Voice AI Engine</div>
                <div className="text-xs text-muted-foreground">ASR + NLP + TTS</div>
              </div>
              <div className="border-2 border-primary p-4 bg-primary/5">
                <div className="text-sm font-medium mb-2">Intelligence Layer</div>
                <div className="text-xs text-muted-foreground">Scoring + Classification</div>
              </div>
              <div className="border-2 border-primary p-4 bg-primary/5">
                <div className="text-sm font-medium mb-2">Data Extraction</div>
                <div className="text-xs text-muted-foreground">Entity Recognition</div>
              </div>
            </div>

            {/* Output Layer */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-muted-foreground mb-6">OUTPUT LAYER</div>
              <div className="border border-border p-4 bg-background">
                <div className="text-sm font-medium mb-2">CRM Systems</div>
                <div className="text-xs text-muted-foreground">Salesforce / HubSpot</div>
              </div>
              <div className="border border-border p-4 bg-background">
                <div className="text-sm font-medium mb-2">Agent Dashboard</div>
                <div className="text-xs text-muted-foreground">Real-time Updates</div>
              </div>
              <div className="border border-border p-4 bg-background">
                <div className="text-sm font-medium mb-2">Analytics Engine</div>
                <div className="text-xs text-muted-foreground">Performance Metrics</div>
              </div>
            </div>
          </div>

          {/* Data Flow Arrows */}
          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>Inbound Data</span>
              <span>→</span>
              <span>AI Processing</span>
              <span>→</span>
              <span>Structured Output</span>
              <span>→</span>
              <span>CRM / Agent Assignment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Voice Intelligence Capabilities */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-medium tracking-tight mb-8">Advanced Voice Intelligence</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Sophisticated language processing designed specifically for Dubai's multilingual real estate market
            </p>

            <div className="space-y-8">
              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-lg font-medium mb-2">Multi-Accent Recognition</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Trained on Middle Eastern, South Asian, European, and American English accents with 95%+ accuracy
                </p>
              </div>
              <div className="border-l-2 border-border pl-6">
                <h3 className="text-lg font-medium mb-2">Contextual Conversation Handling</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Maintains conversation context across multiple topics, handles interruptions, and clarifies ambiguous requests
                </p>
              </div>
              <div className="border-l-2 border-border pl-6">
                <h3 className="text-lg font-medium mb-2">Adaptive Questioning Logic</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dynamically adjusts conversation flow based on detected intent, urgency, and qualification status
                </p>
              </div>
              <div className="border-l-2 border-border pl-6">
                <h3 className="text-lg font-medium mb-2">Real-Time Data Structuring</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Extracts budget ranges, timelines, property preferences, and location requirements during live conversation
                </p>
              </div>
              <div className="border-l-2 border-border pl-6">
                <h3 className="text-lg font-medium mb-2">Automated Follow-Up Triggers</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Sets callback reminders, schedules viewings, and initiates email sequences based on conversation outcomes
                </p>
              </div>
            </div>
          </div>

          {/* Transcript Panel Visual */}
          <div className="bg-card border border-border p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <span className="text-sm font-medium">Call Transcript Analysis</span>
              <span className="text-xs text-muted-foreground">Real-time</span>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-muted p-4 text-sm">
                <p className="text-muted-foreground mb-2">Elara: What is your budget range for the property?</p>
                <div className="text-xs text-primary">→ Intent: Budget Inquiry</div>
              </div>
              <div className="bg-primary/10 p-4 text-sm">
                <p className="mb-2">Caller: I'm looking at around <span className="bg-primary/30 px-1">1.5 to 2 million</span>, maybe a bit more for the right place.</p>
                <div className="text-xs text-primary">→ Extracted: AED 1.5M - 2M (flexible upward)</div>
              </div>
              <div className="bg-muted p-4 text-sm">
                <p className="text-muted-foreground mb-2">Elara: When are you planning to move?</p>
                <div className="text-xs text-primary">→ Intent: Timeline Qualification</div>
              </div>
              <div className="bg-primary/10 p-4 text-sm">
                <p className="mb-2">Caller: I need to find something in the <span className="bg-primary/30 px-1">next 3 months</span>.</p>
                <div className="text-xs text-primary">→ Extracted: Timeline: Q2 2026 (High urgency)</div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Lead Quality:</span>
                  <span className="ml-2 font-medium text-primary">High</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Confidence:</span>
                  <span className="ml-2 font-medium">94%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* CRM Integration Layer */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Seamless CRM Integration</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            API-first architecture connects with your existing tech stack
          </p>
        </div>

        {/* CRM Logos */}
        <div className="flex flex-wrap items-center justify-center gap-12 mb-16">
          <div className="border border-border px-8 py-4 text-lg font-medium">Salesforce</div>
          <div className="border border-border px-8 py-4 text-lg font-medium">HubSpot</div>
          <div className="border border-border px-8 py-4 text-lg font-medium">Zoho</div>
          <div className="border border-border px-8 py-4 text-lg font-medium">Custom API</div>
        </div>

        {/* Integration Flow Diagram */}
        <div className="bg-card border border-border p-12 mb-16">
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="w-32 h-32 border-2 border-primary flex items-center justify-center mb-4 mx-auto">
                <span className="font-medium">ELARA</span>
              </div>
              <div className="text-sm text-muted-foreground">Voice AI Engine</div>
            </div>

            <div className="flex-1 px-8">
              <div className="h-px bg-border relative">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-4">
                  <div className="text-xs text-muted-foreground whitespace-nowrap">API Layer</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 border-2 border-border flex items-center justify-center mb-4 mx-auto">
                <span className="font-medium text-sm">CRM</span>
              </div>
              <div className="text-sm text-muted-foreground">Your System</div>
            </div>

            <div className="flex-1 px-8">
              <div className="h-px bg-border relative">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-4">
                  <div className="text-xs text-muted-foreground whitespace-nowrap">Webhooks</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 border-2 border-border flex items-center justify-center mb-4 mx-auto">
                <span className="font-medium text-sm">AGENT</span>
              </div>
              <div className="text-sm text-muted-foreground">Dashboard</div>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <h4 className="font-medium mb-3">Real-Time Sync</h4>
            <p className="text-sm text-muted-foreground">
              Sub-second latency for contact updates and lead status changes
            </p>
          </div>
          <div className="text-center">
            <h4 className="font-medium mb-3">API-Based Architecture</h4>
            <p className="text-sm text-muted-foreground">
              RESTful APIs and GraphQL support for flexible integration
            </p>
          </div>
          <div className="text-center">
            <h4 className="font-medium mb-3">Webhook Automation</h4>
            <p className="text-sm text-muted-foreground">
              Trigger custom workflows and third-party automations
            </p>
          </div>
          <div className="text-center">
            <h4 className="font-medium mb-3">Custom Routing Logic</h4>
            <p className="text-sm text-muted-foreground">
              Define lead assignment rules based on score, location, or budget
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Use Cases - Full Dubai Market */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Use Cases Across Dubai Real Estate</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Automated lead handling for every segment of the Dubai property market
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Use Case 1 */}
          <div className="border border-border p-8 hover:border-primary transition-colors">
            <div className="text-3xl font-medium mb-4">01</div>
            <h3 className="text-lg font-medium mb-3">Inbound Web Leads</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Instant response to property portal inquiries from Bayut, Property Finder, and Dubizzle
            </p>
            <div className="text-sm font-medium text-primary">↑ 3.2× more leads qualified</div>
          </div>

          {/* Use Case 2 */}
          <div className="border border-border p-8 hover:border-primary transition-colors">
            <div className="text-3xl font-medium mb-4">02</div>
            <h3 className="text-lg font-medium mb-3">Cold Database Reactivation</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Automated outbound calling to dormant leads with updated property matches
            </p>
            <div className="text-sm font-medium text-primary">↑ 18% reactivation rate</div>
          </div>

          {/* Use Case 3 */}
          <div className="border border-border p-8 hover:border-primary transition-colors">
            <div className="text-3xl font-medium mb-4">03</div>
            <h3 className="text-lg font-medium mb-3">VIP Lead Routing</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              High-budget inquiries automatically routed to senior agents within 60 seconds
            </p>
            <div className="text-sm font-medium text-primary">↓ 67% response time</div>
          </div>

          {/* Use Case 4 */}
          <div className="border border-border p-8 hover:border-primary transition-colors">
            <div className="text-3xl font-medium mb-4">04</div>
            <h3 className="text-lg font-medium mb-3">Long-Term Buyer Nurturing</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Scheduled follow-ups for leads with 6-12 month timelines, maintaining engagement
            </p>
            <div className="text-sm font-medium text-primary">↑ 41% conversion increase</div>
          </div>

          {/* Use Case 5 */}
          <div className="border border-border p-8 hover:border-primary transition-colors">
            <div className="text-3xl font-medium mb-4">05</div>
            <h3 className="text-lg font-medium mb-3">24/7 Speed-to-Lead</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              After-hours and weekend inquiries handled immediately, no lead left waiting
            </p>
            <div className="text-sm font-medium text-primary">&lt;24h response guarantee</div>
          </div>

          {/* Use Case 6 */}
          <div className="border border-border p-8 hover:border-primary transition-colors">
            <div className="text-3xl font-medium mb-4">06</div>
            <h3 className="text-lg font-medium mb-3">Off-Plan Project Launches</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Handle inquiry spikes during new development launches without additional staff
            </p>
            <div className="text-sm font-medium text-primary">Scales instantly</div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Metrics & Performance */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Performance Metrics</h2>
          <p className="text-muted-foreground">Based on internal pilot deployments with Dubai real estate agencies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="text-center">
            <div className="text-6xl font-medium mb-4">67%</div>
            <div className="text-lg mb-2">Time Saved</div>
            <p className="text-sm text-muted-foreground">
              on initial lead qualification and data entry
            </p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-medium mb-4">3.2×</div>
            <div className="text-lg mb-2">More Leads Qualified</div>
            <p className="text-sm text-muted-foreground">
              compared to manual handling during peak periods
            </p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-medium mb-4">41%</div>
            <div className="text-lg mb-2">Conversion Increase</div>
            <p className="text-sm text-muted-foreground">
              from faster response times and consistent follow-up
            </p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-medium mb-4">&lt;24h</div>
            <div className="text-lg mb-2">Response Guarantee</div>
            <p className="text-sm text-muted-foreground">
              for all inbound inquiries, 24/7 availability
            </p>
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-border max-w-3xl mx-auto">
          <div className="bg-muted p-8 text-center">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Performance metrics based on internal pilot deployments with 3 Dubai-based agencies 
              over a 6-month period (July 2025 - January 2026). Results vary based on lead volume, 
              property inventory, and CRM integration depth.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Security & Compliance */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Built for Enterprise & UAE Compliance</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Enterprise-grade security and regulatory compliance for the UAE market
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="border border-border p-8 text-center">
            <div className="w-12 h-12 border-2 border-primary mx-auto mb-6 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-medium mb-3">UAE Telecom-Ready</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fully compliant with UAE Telecommunications Regulatory Authority standards
            </p>
          </div>

          <div className="border border-border p-8 text-center">
            <div className="w-12 h-12 border-2 border-border mx-auto mb-6 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
            </div>
            <h3 className="font-medium mb-3">Data Residency Options</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              UAE-based data centers available for local data storage requirements
            </p>
          </div>

          <div className="border border-border p-8 text-center">
            <div className="w-12 h-12 border-2 border-border mx-auto mb-6 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="font-medium mb-3">GDPR Compliant</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Full GDPR compliance including data portability and right to deletion
            </p>
          </div>

          <div className="border border-border p-8 text-center">
            <div className="w-12 h-12 border-2 border-border mx-auto mb-6 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="font-medium mb-3">Secure API Integrations</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              End-to-end encryption for all data transmission and API communications
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Powered by Zenith AI */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Powered by Zenith AI</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Elara is developed and supported by Zenith AI, specialists in advanced AI Agents 
            and enterprise automation systems.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Zenith AI builds production-grade voice agents, intelligent workflow automation, 
            and custom AI solutions for businesses requiring institutional-level reliability and scale.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Founders Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-medium tracking-tight mb-6">Founders</h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Building intelligent voice agents for Dubai and beyond from offices in Dubai and Warsaw
          </p>
        </div>
        
        {/* Founders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Left: Founder Photo */}
          <div>
            <div className="bg-card border border-border overflow-hidden mb-8">
              <img 
                src={foundersImage} 
                alt="Founders - Martyna Uliasz and Blake Lezenski" 
                className="w-full h-auto"
              />
            </div>
            <div className="text-sm text-muted-foreground text-center">
              Offices: Dubai, UAE • Warsaw, Poland
            </div>
          </div>

          {/* Right: Bios */}
          <div className="space-y-12">
            {/* Martyna Uliasz */}
            <div>
              <h3 className="text-2xl font-medium mb-2 tracking-tight">Martyna Uliasz</h3>
              <div className="text-sm text-muted-foreground mb-6">Co-Founder & AI Strategist</div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Martyna Uliasz is an AI strategist with a background in neurocognitive science 
                  and over eight years in technology consulting and enterprise IT. She has led 
                  complex digital initiatives that connect business strategy with scalable AI systems.
                </p>
                <p>
                  As a Women in Tech ambassador, she actively supports greater representation and 
                  leadership of women in emerging technologies.
                </p>
                <p>
                  Combining cognitive science, consulting expertise, and applied AI execution, she 
                  helps organizations adopt intelligent agents that enhance decision-making, optimize 
                  operations, and unlock new growth opportunities.
                </p>
              </div>
            </div>

            <div className="divider"></div>

            {/* Blake Lezenski */}
            <div>
              <h3 className="text-2xl font-medium mb-2 tracking-tight">Blake Lezenski</h3>
              <div className="text-sm text-muted-foreground mb-6">Co-Founder & AI/Web3 VC</div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Blake Lezenski is an AI & Web3 VC. As the Head of Advisory at Outlier Ventures, 
                  he has led the execution of multiple accelerators, including two editions of 
                  FARFETCH Dream Assembly Base Camp.
                </p>
                <p>
                  Having successfully guided 40 startups across 5 cohorts, he is an expert in 
                  immersive commerce and the adoption of AI Agents & Web3 across various industries.
                </p>
                <p>
                  Deeply embedded in the global technology ecosystem and executive advisor to 
                  numerous founders, he matches the needs of fashion brands, corporates, and 
                  foundations with the best startups to help them build technology ecosystems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Visual Elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-24 pt-24 border-t border-border">
          <div className="bg-card border border-border overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1625314897518-bb4fe6e95229?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBBSSUyMHJvYm90JTIwZnV0dXJpc3RpYyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxNDA0MDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="AI Voice Technology" 
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="bg-card border border-border overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1673255745677-e36f618550d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBob2xvZ3JhbXxlbnwxfHx8fDE3NzE0MDQwNDR8MA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="AI Intelligence Systems" 
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Final CTA Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-medium tracking-tight mb-8 leading-tight">
            Ready to Automate Your Lead Qualification?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            See Elara in action with your property listings and CRM integration
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onRequestDemo}
              className="px-10 py-4 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all text-lg"
            >
              Request Demo
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-10 py-4 text-foreground hover:text-primary transition-colors text-lg"
            >
              Talk to Our Team →
            </button>
          </div>
        </div>

        {/* Background decoration */}
        <div className="mt-24 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      </section>

      {/* Final spacing */}
      <div className="h-24"></div>
    </div>
  );
}