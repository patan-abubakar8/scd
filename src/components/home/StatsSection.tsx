import type { IStatInfo } from '../../domain/types';

const stats: IStatInfo[] = [
  { id: '1', value: '20+', label: 'Years', subLabel: 'Experience' },
  { id: '2', value: '500+', label: 'Projects', subLabel: 'Completed' },
  { id: '3', value: '4.8★', label: 'Google', subLabel: 'Rating' },
  { id: '4', value: '70 KM', label: 'Service', subLabel: 'Radius' },
];

const renderStatValue = (value: string) => {
  if (value.endsWith('+')) {
    const num = value.slice(0, -1);
    return (
      <span className="inline-flex items-baseline">
        {num}
        <span className="text-gold font-bold ml-0.5 select-none">+</span>
      </span>
    );
  }
  if (value.endsWith('★')) {
    const num = value.slice(0, -1);
    return (
      <span className="inline-flex items-center">
        {num}
        <span 
          className="material-symbols-outlined text-gold select-none align-middle"
          style={{ 
            fontSize: '1.1em',
            marginLeft: '3px',
            lineHeight: 1,
            fontVariationSettings: "'FILL' 0, 'wght' 300"
          }}
        >
          star
        </span>
      </span>
    );
  }
  if (value.endsWith(' KM')) {
    const num = value.slice(0, -3);
    return (
      <span className="inline-flex items-baseline">
        {num}
        <span className="text-gold font-bold ml-1 text-base sm:text-lg lg:text-[1.3rem] tracking-tight select-none">KM</span>
      </span>
    );
  }
  return <span>{value}</span>;
};

export const StatsSection = () => {
  return (
    <section className="flex flex-col lg:flex-row justify-between items-center py-10 lg:py-20 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto gap-10 lg:gap-12 overflow-hidden">
      
      {/* Left copy */}
      <div className="flex-[0_0_auto] lg:flex-[0_0_380px] text-center lg:text-left w-full lg:w-auto">
        <span className="section-label">Why Choose Us</span>
        <h2 className="section-heading mb-4">
          Built on <span className="text-gold">Experience.</span><br />
          Proven by Results.
        </h2>
        <p className="text-sm md:text-base text-text-secondary leading-relaxed">
          Numbers that reflect our commitment<br className="hidden lg:block" />
          to quality and reliability.
        </p>
      </div>

      {/* Stat cards */}
      <div className="flex-1 w-full flex justify-center lg:justify-end">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full lg:w-auto">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-center items-center text-center border border-gold rounded-[8px] p-4 sm:p-5 md:p-6 bg-card-bg w-full h-[120px] sm:h-[148px] lg:w-[148px] lg:h-[188px] transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-text-primary mb-1">
                {renderStatValue(stat.value)}
              </h3>
              <div className="flex flex-col gap-0.5">
                <p className="text-xs lg:text-[0.8rem] text-text-secondary font-medium">{stat.label}</p>
                {stat.subLabel && <p className="text-xs lg:text-[0.8rem] text-text-secondary font-medium">{stat.subLabel}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

