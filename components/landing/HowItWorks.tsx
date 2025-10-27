type Step = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

const steps: Step[] = [
  {
    number: '1',
    title: 'Detects Your City',
    description: 'Automatically finds local news sources for your area',
    icon: '🧭',
  },
  {
    number: '2',
    title: 'Collects Real News',
    description: 'Scrapes from verified local sites and trusted sources',
    icon: '📰',
  },
  {
    number: '3',
    title: 'AI Verifies Truth',
    description: 'Checks credibility, bias, and source trustworthiness',
    icon: '🤖',
  },
  {
    number: '4',
    title: 'You React',
    description: 'Upvote, comment, or flag — your city, your voice',
    icon: '💬',
  },
];

export function HowItWorks() {
  return (
    <div className="grid md:grid-cols-4 gap-8">
      {steps.map((step, idx) => (
        <div key={idx} className="relative">
          {/* Connection Line */}
          {idx < steps.length - 1 && (
            <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-linear-to-r from-blue-500 to-purple-500 -z-10" />
          )}

          {/* Step Card */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="text-5xl mb-4">{step.icon}</div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-blue-600">{step.number}</span>
              <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
            </div>
            <p className="text-gray-600 text-sm">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
