export interface CarModel {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  slug: string;
}

export const carModels: CarModel[] = [
  {
    id: "1",
    name: "NOVA S-Class",
    category: "EXECUTIVE CLASS",
    price: "From $89,900",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=1000&auto=format&fit=crop",
    slug: "s-class",
  },
  {
    id: "2",
    name: "NOVA X7",
    category: "DOMINANCE",
    price: "From $95,400",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop",
    slug: "x7",
  },
  {
    id: "3",
    name: "NOVA GT",
    category: "PERFORMANCE",
    price: "From $124,900",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000&auto=format&fit=crop",
    slug: "gt",
  },
];