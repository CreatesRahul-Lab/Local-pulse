type Feature = {
  icon: string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: '🧭',
    title: 'Geo-based News Feed',
    description: 'Get news that matters to your neighborhood, not the whole world.',
  },
  {
    icon: '🤖',
    title: 'AI Verification & Bias Detection',
    description: 'Every article analyzed for credibility, bias, and accuracy.',
  },
  {
    icon: '🗞️',
    title: 'Quick Summaries',
    description: 'Understand the story in 50-100 words, not 500.',
  },
  {
    icon: '💬',
    title: 'Community Reactions',
    description: 'See what your neighbors think. Vote, comment, discuss.',
  },
  {
    icon: '🔁',
    title: 'Real-Time Updates',
    description: 'News as it happens, delivered instantly via live updates.',
  },
  {
    icon: '📬',
    title: 'Daily AI Digest',
    description: 'Wake up to a 1-minute summary of what happened in your city.',
  },
];

export function FeaturesGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <div className="text-4xl mb-3">{feature.icon}</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
