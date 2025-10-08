import { useState } from 'react';
import { Bell } from 'lucide-react';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setEmail('');
      setName('');
    }, 800);
  };

  if (submitted) {
    return (
      <div className="bg-black text-white p-6 rounded text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-full mb-3">
          <Bell className="w-5 h-5" />
        </div>
        <p className="text-sm font-medium mb-1">You're on the list!</p>
        <p className="text-xs text-white/70">We'll notify you when Capsona launches.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-6 rounded border border-gray-200">
      <div className="flex items-start gap-3 mb-4">
        <div className="bg-black text-white px-2 py-1 rounded text-xs font-medium">
          Coming Soon
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium text-black mb-1">Get notified at launch</p>
          <p className="text-xs text-gray-600">Join the waitlist for early access to Capsona Core</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors"
        />
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white px-4 py-2 rounded text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          {loading ? 'Joining...' : 'Join Waitlist'}
        </button>
      </form>
    </div>
  );
}
