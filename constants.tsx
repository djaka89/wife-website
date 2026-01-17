
import { Product, Review } from './types';

export const TRANSLATIONS = {
  ru: {
    nav: {
      home: 'Главная',
      shop: 'Коллекции',
      tryon: 'Ателье',
      about: 'Наследие',
      reviews: 'Отзывы',
      contacts: 'Контакты',
    },
    hero: {
      subtitle: "Поэзия Скромности",
      title: 'Сияние Роскоши',
      description: 'Эксклюзивная коллекция утонченных абай и изделий из благородного шелка для тех, кто выбирает безупречность.',
      shopBtn: 'Открыть коллекцию',
      tryBtn: 'Виртуальная примерка',
    },
    heritage_sections: {
      silk: {
        title: 'Art of Silk',
        img1: 'https://images.unsplash.com/photo-1616165415772-9168987114b7?q=80&w=800',
        img2: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800',
        desc: 'Наш премиальный шелк Медина отличается благородным матовым блеском и исключительной мягкостью. Это невесомое прикосновение роскоши.'
      },
      details: {
        title: 'Mastery of Details',
        img1: 'https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?q=80&w=800',
        img2: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800',
        desc: 'Каждый невидимый шов и деликатная ручная отделка воплощают философию тихой роскоши. Наши мастера создают одежду, безупречную в каждой детали.'
      },
      silhouette: {
        title: 'Elegant Silhouette',
        img1: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800',
        img2: 'https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800',
        desc: 'Крой BIKA — это баланс современной геометрии и традиционной скромности. Свободный силуэт мягко следует за движениями вашего тела.'
      }
    },
    shop: {
      title: 'Наши Коллекции',
      subtitle: 'Сезон 2024-2025',
      categories: {
        All: 'Все изделия',
        Abaya: 'Абайи',
        Hijab: 'Хиджабы',
        Prayer: 'Для молитвы',
        Dress: 'Платья',
      }
    },
    reservation: {
      tag: 'Консьерж-сервис',
      title: 'Забронировать визит',
      desc: 'Запишитесь на персональную консультацию в наш бутик. Наши стилисты помогут создать ваш идеальный образ.',
      location: 'Выберите бутик',
      consultant: 'Ваш стилист',
      date: 'Дата',
      time: 'Время',
      details: 'Ваши контакты',
      name: 'Полное имя',
      email: 'Email адрес',
      phone: 'Номер телефона',
      submit: 'Подтвердить визит',
      success: 'Благодарим вас. Ваш визит подтвержден. Письмо с подтверждением было отправлено на вашу почту.',
      consultants: {
        amina: { name: 'Амина', role: 'Эксперт по шелку' },
        leyla: { name: 'Лейла', role: 'Ведущий стилист' },
        sara: { name: 'Сара', role: 'Мастер индивидуального пошива' }
      }
    },
    contacts_page: {
      title: 'КОНТАКТЫ',
      subtitle: 'Мы всегда рады вашим вопросам и приглашаем вас в мир высокой моды BIKA. Свяжитесь с нами любым удобным для вас способом.',
      phone: 'Телефон',
      email: 'Электронная почта',
      social: 'Социальные сети',
      whatsapp: 'WhatsApp Чат',
      location: 'Наш Бутик',
      address: '42 Water Street, Brooklyn, New York, 11201',
      nyc_phone: '+1 (212) 555-BIKA',
      dubai_phone: '+971 4 555-BIKA',
      general_email: 'concierge@bika.com'
    },
    cart: {
      title: 'Ваша Корзина',
      empty: 'Ваша корзина пуста.',
      return: 'Вернуться к покупкам',
      total: 'Итого',
      checkout: 'Оформить заказ'
    }
  },
  en: {
    nav: {
      home: 'Home',
      shop: 'Collections',
      tryon: 'Atelier',
      about: 'Heritage',
      reviews: 'Reviews',
      contacts: 'Contacts',
    },
    hero: {
      subtitle: "The Poetry of Modesty",
      title: 'Radiant Luxury',
      description: 'An exclusive collection of refined abayas and noble silk pieces for those who choose perfection.',
      shopBtn: 'Explore Collection',
      tryBtn: 'Virtual Atelier',
    },
    heritage_sections: {
      silk: {
        title: 'Art of Silk',
        img1: 'https://images.unsplash.com/photo-1616165415772-9168987114b7?q=80&w=800',
        img2: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800',
        desc: 'Our premium Medina silk features a noble matte sheen and exceptional softness. It is a weightless touch of luxury designed for comfort.'
      },
      details: {
        title: 'Mastery of Details',
        img1: 'https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?q=80&w=800',
        img2: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800',
        desc: 'Every invisible seam and delicate hand-finish embodies the philosophy of quiet luxury. Our artisans craft garments flawless in every detail.'
      },
      silhouette: {
        title: 'Elegant Silhouette',
        img1: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800',
        img2: 'https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800',
        desc: 'The BIKA cut balances modern geometry with traditional modesty. A free-flowing silhouette gracefully follows the movement of your body.'
      }
    },
    shop: {
      title: 'The Collections',
      subtitle: 'Season 2024-2025',
      categories: {
        All: 'All Collections',
        Abaya: 'Abayas',
        Hijab: 'Hijabs',
        Prayer: 'Prayer Wear',
        Dress: 'Dresses',
      }
    },
    reservation: {
      tag: 'Concierge Service',
      title: 'Book a Private Visit',
      desc: 'Schedule a personal consultation at our boutique. Our stylists will help you curate your perfect ensemble.',
      location: 'Select Boutique',
      consultant: 'Your Stylist',
      date: 'Preferred Date',
      time: 'Preferred Time',
      details: 'Your Details',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      submit: 'Confirm Appointment',
      success: 'Thank you. Your visit has been confirmed. A confirmation email has been sent.',
      consultants: {
        amina: { name: 'Amina', role: 'Silk Specialist' },
        leyla: { name: 'Leila', role: 'Lead Stylist' },
        sara: { name: 'Sara', role: 'Master Tailor' }
      }
    },
    contacts_page: {
      title: 'CONTACTS',
      subtitle: 'Our experts are always here to assist you in curating your perfect look. We welcome you to get in touch with Maison BIKA.',
      phone: 'Phone',
      email: 'Email',
      social: 'Social Media',
      whatsapp: 'WhatsApp Chat',
      location: 'Our Boutique',
      address: '42 Water Street, Brooklyn, New York, 11201',
      nyc_phone: '+1 (212) 555-BIKA',
      dubai_phone: '+971 4 555-BIKA',
      general_email: 'concierge@bika.com'
    },
    cart: {
      title: 'Your Bag',
      empty: 'Your bag is empty.',
      return: 'Return to shopping',
      total: 'Total',
      checkout: 'Proceed to Checkout'
    }
  }
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Collections' },
  { id: 'tryon', label: 'Atelier' },
  { id: 'about', label: 'Heritage' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contacts', label: 'Contacts' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'a1',
    name: { ru: 'Абайя Silk Organza', en: 'Silk Organza Abaya' },
    category: 'Abaya',
    price: 345,
    description: { 
      ru: 'Шедевр из премиальной шелковой органзы с вышивкой ручной работы.',
      en: 'Masterpiece of premium silk organza with hand-made embroidery.'
    },
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800&auto=format&fit=crop',
    colors: ['Champagne', 'Onyx'],
    isBestseller: true
  },
  {
    id: 'a2',
    name: { ru: 'Черная Нида Classic', en: 'Classic Black Nidha' },
    category: 'Abaya',
    price: 210,
    description: {
      ru: 'Классическая закрытая абайя из элитной ткани Нида.',
      en: 'Classic closed abaya made from elite Nidha fabric.'
    },
    image: 'https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=800&auto=format&fit=crop',
    colors: ['Midnight Black'],
    isBestseller: true
  },
  {
    id: 'a3',
    name: { ru: 'Royal Velvet Kaftan', en: 'Royal Velvet Kaftan' },
    category: 'Abaya',
    price: 520,
    description: {
      ru: 'Роскошный бархатный кафтан с золотым шитьем для особых случаев.',
      en: 'Luxurious velvet kaftan with gold embroidery for special occasions.'
    },
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop',
    colors: ['Burgundy', 'Forest Green'],
    isNew: true
  },
  {
    id: 'h1',
    name: { ru: 'Хиджаб Medina Silk', en: 'Medina Silk Hijab' },
    category: 'Hijab',
    price: 65,
    description: {
      ru: 'Невероятно мягкий шелк Медина, идеально держит форму.',
      en: 'Incredibly soft Medina silk, holds shape perfectly.'
    },
    image: 'https://images.unsplash.com/photo-1616165415772-9168987114b7?q=80&w=800&auto=format&fit=crop',
    colors: ['Emerald', 'Sand'],
    isNew: true
  },
  {
    id: 'h2',
    name: { ru: 'Premium Chiffon Shawl', en: 'Premium Chiffon Shawl' },
    category: 'Hijab',
    price: 45,
    description: {
      ru: 'Легкий и воздушный шифон высшего качества.',
      en: 'Lightweight and airy premium quality chiffon.'
    },
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop',
    colors: ['Pearl White', 'Dusk Rose'],
    isBestseller: false
  },
  {
    id: 'd1',
    name: { ru: 'Modest Satin Gown', en: 'Modest Satin Gown' },
    category: 'Dress',
    price: 280,
    description: {
      ru: 'Элегантное атласное платье с закрытым силуэтом.',
      en: 'Elegant satin gown with a modest, flowing silhouette.'
    },
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
    colors: ['Silver Blue', 'Deep Teal'],
    isNew: true
  },
  {
    id: 'p1',
    name: { ru: 'Lace Prayer Set', en: 'Lace Prayer Set' },
    category: 'Prayer',
    price: 120,
    description: {
      ru: 'Набор для молитвы из мягкого хлопка с отделкой кружевом.',
      en: 'Soft cotton prayer set with delicate lace trim.'
    },
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=800&auto=format&fit=crop',
    colors: ['Ivory'],
    isBestseller: false
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Amina S.',
    location: 'Brooklyn, NY',
    content: {
      ru: 'Качество шелка просто невероятное. Чувствую себя королевой.',
      en: 'The silk quality is just incredible. I feel like a queen.'
    },
    rating: 5,
    date: '12.03.2024'
  }
];
