export const site = {
  name: 'Анна Петрова',
  title: 'Анна Петрова — семейное и наследственное право',
  description:
    'Частный юрист по семейному и наследственному праву. Консультации, представительство в суде, сопровождение сделок.',
  url: 'https://anna-petrova-lawyer.ru',
  phone: '+7 (495) 123-45-67',
  email: 'info@anna-petrova-lawyer.ru',
  address: 'г. Москва, ул. Тверская, д. 12, офис 405',
  inn: '7701234567',
  ogrn: '1234567890123',
  workingHours: 'Пн–Пт: 9:00–18:00',
} as const;

export const navItems = [
  { href: '/', label: 'Главная' },
  { href: '/services', label: 'Услуги' },
  { href: '/about', label: 'Обо мне' },
  { href: '/contacts', label: 'Контакты' },
] as const;
