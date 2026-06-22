import type { IProduct } from '../../domain/types';

interface ProductCardProps {
  product: IProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-card-bg rounded-[8px] overflow-hidden shadow-sm border border-border hover:shadow-card-hover transition-all duration-300 group">
      {/* Product Image */}
      <div className="aspect-[4/3] bg-bg flex items-center justify-center p-6 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/f3f4f6/a1a1aa?text=Product+Image';
          }}
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-text-primary mb-0.5">{product.title}</h3>
          <p className="text-xs font-bold text-gold uppercase tracking-wider">{product.brand}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-text-primary">
            <span className="material-symbols-outlined text-[18px] text-gold">inventory_2</span>
            <span className="text-sm font-semibold">{product.stock}</span>
          </div>
          <div className="text-text-primary">
            <span className="text-lg font-bold">₹ {product.price}</span>
            <span className="text-sm font-medium text-text-secondary">/{product.unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
