import { Product, Category, ShippingOption } from './types';

export const GEMINI_MODEL_CHAT = 'gemini-3-flash-preview';

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'standard',
    name: 'الشحن القياسي',
    price: 50,
    description: 'توصيل خلال 3-5 أيام عمل',
    estimatedDays: '3-5 أيام'
  },
  {
    id: 'express',
    name: 'الشحن السريع',
    price: 150,
    description: 'توصيل خلال 1-2 أيام عمل',
    estimatedDays: '1-2 أيام'
  },
  {
    id: 'royal',
    name: 'الشحن الملكي',
    price: 300,
    description: 'توصيل في نفس اليوم (المناطق المدعومة)',
    estimatedDays: 'نفس اليوم'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "MacBook Pro M3 Max",
    price: 165000,
    originalPrice: 185000,
    discountPercentage: 11,
    description: "الأقوى في فئته، مصمم للمحترفين والمبدعين. احصل عليه الآن بخصم لفترة محدودة.",
    category: Category.LAPTOPS,
    image: "https://picsum.photos/400/400?random=1",
    imageUrls: [
      "https://picsum.photos/600/600?random=1",
      "https://picsum.photos/600/600?random=10",
      "https://picsum.photos/600/600?random=100"
    ],
    specs: {
      cpu: "M3 Max",
      ram: "36GB",
      storage: "1TB SSD",
      screen: "16.2 inch"
    },
    isNew: true,
    rating: 5.0
  },
  {
    id: 2,
    name: "Dell XPS 15 OLED",
    price: 99000,
    originalPrice: 115000,
    discountPercentage: 14,
    description: "تجسيد للفخامة والأداء. تصميم فائق النحافة مع شاشة OLED بدقة 3.5K.",
    category: Category.LAPTOPS,
    image: "https://picsum.photos/400/400?random=2",
    imageUrls: [
      "https://picsum.photos/600/600?random=2",
      "https://picsum.photos/600/600?random=20",
      "https://picsum.photos/600/600?random=200"
    ],
    specs: {
      cpu: "Intel Core i9",
      ram: "32GB",
      storage: "1TB SSD",
      screen: "15.6 inch OLED"
    },
    rating: 4.8
  },
  {
    id: 3,
    name: "Asus ROG Zephyrus G14",
    price: 82000,
    originalPrice: 95000,
    discountPercentage: 13,
    description: "وحش الألعاب في هيكل مدمج. مثالي للطلاب واللاعبين الباحثين عن التنقل.",
    category: Category.LAPTOPS,
    image: "https://picsum.photos/400/400?random=3",
    imageUrls: [
      "https://picsum.photos/600/600?random=3",
      "https://picsum.photos/600/600?random=30",
      "https://picsum.photos/600/600?random=300"
    ],
    specs: {
      cpu: "AMD Ryzen 9",
      ram: "16GB",
      storage: "512GB SSD",
      screen: "14 inch 120Hz"
    },
    rating: 4.7
  },
  {
    id: 4,
    name: "Samsung Odyssey Monitor",
    price: 48000,
    originalPrice: 55000,
    discountPercentage: 12,
    description: "شاشة منحنية غامرة تضعك في قلب الحدث بدقة ووضوح مذهلين.",
    category: Category.MONITORS,
    image: "https://picsum.photos/400/400?random=4",
    imageUrls: [
      "https://picsum.photos/600/600?random=4",
      "https://picsum.photos/600/600?random=40",
      "https://picsum.photos/600/600?random=400"
    ],
    specs: {
      screen: "49 inch Ultrawide"
    } as any,
    rating: 4.9
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    price: 15500,
    originalPrice: 18500,
    discountPercentage: 16,
    description: "عزل ضوضاء رائد في الصناعة وصوت نقي، مثالية للتركيز أثناء العمل.",
    category: Category.ACCESSORIES,
    image: "https://picsum.photos/400/400?random=5",
    imageUrls: [
      "https://picsum.photos/600/600?random=5",
      "https://picsum.photos/600/600?random=50",
      "https://picsum.photos/600/600?random=500"
    ],
    specs: {},
    rating: 4.8
  },
  {
    id: 6,
    name: "Lenovo ThinkPad X1 Carbon",
    price: 92000,
    originalPrice: 105000,
    discountPercentage: 12,
    description: "الخيار الأول لرجال الأعمال. متانة فائقة ولوحة مفاتيح مريحة.",
    category: Category.LAPTOPS,
    image: "https://picsum.photos/400/400?random=6",
    imageUrls: [
      "https://picsum.photos/600/600?random=6",
      "https://picsum.photos/600/600?random=60",
      "https://picsum.photos/600/600?random=600"
    ],
    specs: {
      cpu: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      screen: "14 inch IPS"
    },
    rating: 4.6
  }
];