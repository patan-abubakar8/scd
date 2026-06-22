const items = [
  {
    id: 'mission',
    icon: <span className="material-symbols-outlined text-[20px]">explore</span>,
    title: 'Our Mission',
    paragraphs: [
      'To elevate interior spaces by integrating structural integrity with breathtaking aesthetic design.',
      'We strive to provide unparalleled service and innovative solutions that transform ordinary ceilings into extraordinary architectural statements.',
    ],
  },
  {
    id: 'vision',
    icon: <span className="material-symbols-outlined text-[20px]">visibility</span>,
    title: 'Our Vision',
    paragraphs: [
      'To become the most trusted ceiling solutions brand in South India - known for sustainable craftsmanship and innovative design.',
      'We aim to preserve artisan traditions while delivering modern, high-quality experiences for every client.',
    ],
  },
];

export const MissionVisionSection = () => {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
      {/* Section header */}
      <div className="mb-10 md:mb-14 text-center lg:text-left">
        <span className="section-label">What Drives Us</span>
        <h2 className="section-heading">Mission & Vision</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="border border-border rounded-[8px] p-7 bg-card-bg hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-[6px] border border-gold/25 bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary tracking-tight">{item.title}</h3>
            </div>
            <div className="text-text-secondary text-sm md:text-base leading-relaxed flex flex-col gap-3">
              {item.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
