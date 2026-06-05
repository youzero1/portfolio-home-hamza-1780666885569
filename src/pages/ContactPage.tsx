import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <div className="section-divider"></div>
        <h1 className="text-4xl font-bold text-white font-playfair mb-4">Get In Touch</h1>
        <p className="text-gray-400 text-lg">Have a project in mind? Let's talk!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Contact Information</h2>
          <div className="space-y-5">
            {[
              { icon: <Mail size={20} />, label: 'Email', value: 'shayan@example.com' },
              { icon: <Phone size={20} />, label: 'Phone', value: '+92 300 1234567' },
              { icon: <MapPin size={20} />, label: 'Location', value: 'Islamabad, Pakistan' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-purple-400" style={{ background: 'rgba(192,132,252,0.1)', border: '1px solid rgba(192,132,252,0.2)' }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-xl" style={{ backgroundColor: '#16213e', border: '1px solid rgba(192,132,252,0.15)' }}>
            <p className="text-gray-400 text-sm leading-relaxed italic">
              "I'm always excited to work on new projects and collaborate with talented people. Don't hesitate to reach out — let's create something amazing together!"
            </p>
            <p className="text-purple-400 text-sm font-semibold mt-3">— Shayan Mehmood</p>
          </div>
        </div>

        {/* Form */}
        <div>
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <CheckCircle size={64} className="text-green-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-gray-400">Thank you for reaching out. I'll get back to you soon.</p>
              <button
                className="mt-6 px-6 py-2 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}
                onClick={() => setSubmitted(false)}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Shayan Mehmood' },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'shayan@example.com' },
                { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Project Inquiry' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-gray-400 text-sm mb-1">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={(form as any)[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-all"
                    style={{
                      backgroundColor: '#16213e',
                      border: '1px solid rgba(192,132,252,0.2)',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(192,132,252,0.6)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(192,132,252,0.2)')}
                  />
                </div>
              ))}
              <div>
                <label className="block text-gray-400 text-sm mb-1">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none resize-none transition-all"
                  style={{
                    backgroundColor: '#16213e',
                    border: '1px solid rgba(192,132,252,0.2)',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(192,132,252,0.6)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(192,132,252,0.2)')}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}
              >
                {loading ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
