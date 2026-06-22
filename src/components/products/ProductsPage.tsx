import { useState, useMemo } from 'react';
import { ProductFilters } from './ProductFilters';
import { ProductCard } from './ProductCard';
import { products } from '../../shared/data/products';

// ─── Coming Soon overlay (shown until product list is ready) ───────────────
const SHOW_COMING_SOON = true;

export const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  if (SHOW_COMING_SOON) {
    return (
      <div className="bg-bg min-h-screen flex flex-col items-center justify-center py-20 px-5 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gold/10 dark:bg-gold/5 border border-gold/30 rounded-full px-5 py-2 mb-10 text-[13px] font-semibold tracking-[0.08em] text-gold uppercase select-none">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          Products Catalogue
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            marginBottom: '24px',
            color: 'var(--color-text-primary)',
          }}
        >
          Coming{' '}
          <span style={{ color: '#b8972e' }}>Soon</span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: '520px',
            lineHeight: 1.7,
            marginBottom: '48px',
          }}
        >
          We're curating our full product catalogue with the finest ceiling
          materials and decorative accessories. Check back shortly!
        </p>

        {/* Divider with icon */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '48px',
          }}
        >
          <div style={{ height: 1, width: 80, background: '#e8cd96' }} />
          <span style={{ fontSize: 28 }}>🏗️</span>
          <div style={{ height: 1, width: 80, background: '#e8cd96' }} />
        </div>

        {/* CTA */}
        <a
          href="#contact"
          style={{
            display: 'inline-block',
            background: 'var(--color-text-primary)',
            color: 'var(--color-bg)',
            padding: '14px 36px',
            borderRadius: '6px',
            fontSize: '15px',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.background = '#b8972e')}
          onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.background = 'var(--color-text-primary)')}
        >
          Contact Us in the Meantime
        </a>

        <style>{`
          @keyframes pulse-dot {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.3); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="bg-bg min-h-screen py-16 md:py-20 px-5 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Header Section */}
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          <span className="text-gold uppercase">Super</span>{' '}
          <span className="text-text-primary uppercase">Products</span>
        </h1>
      </div>

      {/* Filters Section */}
      <ProductFilters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};
