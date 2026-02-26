import { X } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', company: '', email: '', message: '' });
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border max-w-md w-full p-10 relative shadow-minimal">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <>
            <h3 className="text-2xl font-medium mb-3 tracking-tight">Get Started</h3>
            <p className="text-sm text-muted-foreground mb-8">
              Connect with our team to discuss your AI strategy needs
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="name" className="text-sm">Name</Label>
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
                <Label htmlFor="message" className="text-sm">Message (Optional)</Label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-2 w-full px-4 py-3 bg-input border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all text-sm"
              >
                Submit
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-2 border-foreground flex items-center justify-center mx-auto mb-6">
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
            <h3 className="text-xl font-medium mb-3 tracking-tight">Request Received</h3>
            <p className="text-sm text-muted-foreground">
              We'll be in touch within 24 hours.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}