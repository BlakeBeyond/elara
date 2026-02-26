import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';

// Contact Page - Elara Contact
export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    monthlyLeads: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', company: '', email: '', phone: '', monthlyLeads: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-6xl font-medium tracking-tight mb-6">
          Get in touch
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Schedule a personalized demo to see Elara handle real property inquiries 
          with your Dubai Marina listings.
        </p>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="divider"></div>
      </div>

      {/* Contact Form & Info */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form */}
          <div>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-sm">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company" className="text-sm">Company</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="text-sm">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-sm">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="monthlyLeads" className="text-sm">Monthly Lead Volume</Label>
                  <select
                    id="monthlyLeads"
                    value={formData.monthlyLeads}
                    onChange={(e) => setFormData({ ...formData, monthlyLeads: e.target.value })}
                    className="mt-2 w-full px-4 py-3 bg-input border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  >
                    <option value="">Select range</option>
                    <option value="0-100">0-100 leads/month</option>
                    <option value="100-500">100-500 leads/month</option>
                    <option value="500-1000">500-1,000 leads/month</option>
                    <option value="1000+">1,000+ leads/month</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message" className="text-sm">Tell us about your needs</Label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-2 w-full px-4 py-3 bg-input border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    rows={5}
                    placeholder="What properties are you managing? What are your main lead qualification challenges?"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
                >
                  Request Demo
                </button>
              </form>
            ) : (
              <div className="py-16">
                <div className="w-12 h-12 border-2 border-foreground flex items-center justify-center mb-6">
                  <svg
                    className="w-6 h-6 text-foreground"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-medium mb-3 tracking-tight">Demo Request Received</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Thank you for your interest. Our team will contact you within 24 hours 
                  to schedule a personalized demo with your property listings.
                </p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-medium mb-6">Direct Contact</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <span className="text-foreground font-medium">Sales Inquiries</span><br />
                  <a href="mailto:sales@elara.ai" className="hover:text-foreground transition-colors">
                    sales@elara.ai
                  </a>
                </p>
                <p>
                  <span className="text-foreground font-medium">Technical Support</span><br />
                  <a href="mailto:support@elara.ai" className="hover:text-foreground transition-colors">
                    support@elara.ai
                  </a>
                </p>
                <p>
                  <span className="text-foreground font-medium">Phone</span><br />
                  <a href="tel:+971501234567" className="hover:text-foreground transition-colors">
                    +971 50 123 4567
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-medium mb-6">Office Locations</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <span className="text-foreground font-medium">Dubai Office</span><br />
                  Dubai Marina<br />
                  United Arab Emirates
                </p>
                <p>
                  <span className="text-foreground font-medium">London Office</span><br />
                  United Kingdom
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-medium mb-6">Response Time</h3>
              <p className="text-muted-foreground leading-relaxed">
                All demo requests receive a response within 24 hours during business days. 
                For urgent inquiries, please call our direct line.
              </p>
            </div>

            <div className="border-t border-border pt-8">
              <h4 className="font-medium mb-4">What to expect in your demo</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary">—</span>
                  <span>Live demonstration with your property listings</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">—</span>
                  <span>CRM integration walkthrough</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">—</span>
                  <span>Custom pricing based on your lead volume</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">—</span>
                  <span>Implementation timeline and support options</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24"></div>
    </div>
  );
}
