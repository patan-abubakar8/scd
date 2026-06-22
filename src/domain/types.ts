export interface IStatInfo {
  id: string;
  value: string;
  label: string;
  subLabel?: string;
}

export interface IProduct {
  id: string;
  title: string;
  brand: string;
  stock: number;
  price: number;
  unit: string;
  image: string;
  category: string;
}

export interface INavLink {
  id: string;
  label: string;
  href: string;
}
