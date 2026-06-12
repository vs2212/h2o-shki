import { connectToDatabase } from './mongodb'
import { hashPassword } from './auth'
import type { Direction, Event, NewsItem, GalleryAlbum, ScheduleItem, ContactInfo } from './models'
import { ObjectId } from 'mongodb'

export async function seedDatabase() {
  const { db } = await connectToDatabase()

  // Check if already seeded
  const adminExists = await db.collection('admins').findOne({})
  if (adminExists) {
    console.log('Database already seeded')
    return
  }

  // Create admin user
  const passwordHash = await hashPassword('admin123')
  await db.collection('admins').insertOne({
    username: 'admin',
    passwordHash,
    createdAt: new Date(),
  })

  // Seed directions
  const directions: Omit<Direction, '_id'>[] = [
    {
      name: 'Грудничковое плавание',
      slug: 'grudnichkovoe-plavanie',
      shortDescription: 'Плавание для малышей от 2 месяцев до 1 года с родителями',
      fullDescription: 'Грудничковое плавание — это уникальная методика раннего развития малышей в воде. Занятия проводятся в теплом бассейне с чистейшей водой вместе с родителями. Мы используем специальные упражнения, которые способствуют физическому и эмоциональному развитию ребенка.',
      ageRange: '2 мес - 1 год',
      image: '/images/directions/infant-swimming.png',
      benefits: ['Укрепление иммунитета', 'Развитие моторики', 'Улучшение сна', 'Связь с родителями'],
      schedule: 'Пн, Ср, Пт: 10:00-12:00',
      order: 1,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Раннее плавание',
      slug: 'rannee-plavanie',
      shortDescription: 'Обучение плаванию детей от 1 до 3 лет',
      fullDescription: 'Программа раннего плавания разработана специально для малышей, которые только начинают знакомство с водой. Опытные инструкторы помогут ребенку адаптироваться к водной среде и освоить базовые навыки плавания в игровой форме.',
      ageRange: '1-3 года',
      image: '/images/directions/toddler-swimming.png',
      benefits: ['Адаптация к воде', 'Базовые навыки', 'Игровая форма', 'Социализация'],
      schedule: 'Вт, Чт, Сб: 10:00-12:00',
      order: 2,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Плавание для дошкольников',
      slug: 'plavanie-doshkolniki',
      shortDescription: 'Обучение технике плавания детей 3-6 лет',
      fullDescription: 'Занятия для дошкольников направлены на обучение основным стилям плавания: кроль, брасс, спина. Дети учатся правильно дышать, держаться на воде и уверенно чувствовать себя в бассейне.',
      ageRange: '3-6 лет',
      image: '/images/directions/toddler-swimming.png',
      benefits: ['Техника плавания', 'Правильное дыхание', 'Выносливость', 'Координация'],
      schedule: 'Пн-Сб: 15:00-18:00',
      order: 3,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Спортивное плавание',
      slug: 'sportivnoe-plavanie',
      shortDescription: 'Профессиональная подготовка юных пловцов 6-14 лет',
      fullDescription: 'Спортивное плавание для детей, которые хотят достичь высоких результатов. Программа включает освоение всех стилей плавания, участие в соревнованиях и подготовку к получению спортивных разрядов.',
      ageRange: '6-14 лет',
      image: '/images/directions/sports-swimming.png',
      benefits: ['Все стили плавания', 'Соревнования', 'Спортивные разряды', 'Профессиональный рост'],
      schedule: 'Пн-Сб: 16:00-20:00',
      order: 4,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Синхронное плавание',
      slug: 'sinhronnoe-plavanie',
      shortDescription: 'Художественное плавание для девочек 5-12 лет',
      fullDescription: 'Синхронное плавание сочетает в себе плавание, гимнастику и танец. Девочки учатся выполнять красивые фигуры в воде под музыку, развивают грацию, гибкость и артистизм.',
      ageRange: '5-12 лет',
      image: '/images/directions/synchronized-swimming.png',
      benefits: ['Грация и пластика', 'Музыкальность', 'Командная работа', 'Артистизм'],
      schedule: 'Вт, Чт, Сб: 16:00-18:00',
      order: 5,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Аквааэробика',
      slug: 'akvaaerobika',
      shortDescription: 'Фитнес в воде для детей и подростков',
      fullDescription: 'Аквааэробика — это веселые и энергичные занятия в воде под музыку. Упражнения укрепляют все группы мышц, при этом нагрузка на суставы минимальна благодаря поддержке воды.',
      ageRange: '7-14 лет',
      image: '/images/directions/aqua-aerobics.png',
      benefits: ['Фитнес без нагрузки', 'Похудение', 'Укрепление мышц', 'Хорошее настроение'],
      schedule: 'Ср, Пт: 17:00-18:00',
      order: 6,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Водное поло',
      slug: 'vodnoe-polo',
      shortDescription: 'Командная игра в воде для детей 8-14 лет',
      fullDescription: 'Водное поло — захватывающий командный вид спорта, который развивает выносливость, скорость и стратегическое мышление. Дети учатся работать в команде и достигать общих целей.',
      ageRange: '8-14 лет',
      image: '/images/directions/water-polo.png',
      benefits: ['Командный дух', 'Стратегическое мышление', 'Выносливость', 'Скорость'],
      schedule: 'Пн, Ср, Пт: 18:00-20:00',
      order: 7,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Прыжки в ��оду',
      slug: 'pryzhki-v-vodu',
      shortDescription: 'Обучение прыжкам с трамплина для детей 6-14 лет',
      fullDescription: 'Прыжки в воду — это спорт, который требует смелости, координации и артистизма. Дети осваивают прыжки с разной высоты, учатся контролировать свое тело в полете.',
      ageRange: '6-14 лет',
      image: '/images/directions/diving.png',
      benefits: ['Смелость', 'Координация', 'Контроль тела', 'Акробатика'],
      schedule: 'Вт, Чт: 17:00-19:00',
      order: 8,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Подводное плавание',
      slug: 'podvodnoe-plavanie',
      shortDescription: 'Основы дайвинга и подводного плавания для детей 10-14 лет',
      fullDescription: 'Курс знакомит детей с удивительным подводным миром. Ребята изучают основы подводного плавания, учатся правильно использовать снаряжение и погружаться под воду.',
      ageRange: '10-14 лет',
      image: '/images/directions/sports-swimming.png',
      benefits: ['Знакомство с дайвингом', 'Подводный мир', 'Безопасность', 'Новые навыки'],
      schedule: 'Сб, Вс: 12:00-14:00',
      order: 9,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Лечебное плавание',
      slug: 'lechebnoe-plavanie',
      shortDescription: 'Оздоровительное плавание для детей с особенностями развития',
      fullDescription: 'Лечебное плавание помогает детям с нарушениями осанки, сколиозом и другими проблемами опорно-двигательного аппарата. Занятия проводятся под наблюдением специалистов.',
      ageRange: '3-14 лет',
      image: '/images/directions/rehabilitation.png',
      benefits: ['Коррекция осанки', 'Реабилитация', 'Укрепление спины', 'Индивидуальный подход'],
      schedule: 'По записи',
      order: 10,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  const insertedDirections = await db.collection('directions').insertMany(directions)
  const directionIds = Object.values(insertedDirections.insertedIds)

  // Seed events
  const events: Omit<Event, '_id'>[] = [
    {
      title: 'Летний кубок H2O\'шки 2024',
      slug: 'letniy-kubok-2024',
      description: 'Ежегодные соревнования по плаванию среди воспитанников центра',
      fullDescription: 'Приглашаем всех воспитанников центра принять участие в ежегодных соревнованиях по плаванию! Будут разыграны медали и кубки в различных возрастных категориях. Победителей ждут ценные призы и грамоты.',
      image: '/images/events/summer-cup.png',
      date: new Date('2024-07-15'),
      location: 'Большой бассейн',
      isUpcoming: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: 'День открытых дверей',
      slug: 'den-otkrytyh-dverey',
      description: 'Бесплатное пробное занятие для новых учеников',
      fullDescription: 'Приходите познакомиться с нашим центром! В этот день мы проводим бесплатные пробные занятия для детей всех возрастов. Вы сможете увидеть наши бассейны, познакомиться с тренерами и задать все интересующие вопросы.',
      image: '/images/events/open-day.png',
      date: new Date('2024-06-01'),
      location: 'Все помещения центра',
      isUpcoming: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: 'Мастер-класс по синхронному плаванию',
      slug: 'master-klass-sinhron',
      description: 'Показательные выступления и мастер-класс от чемпионов',
      fullDescription: 'Уникальная возможность увидеть выступление мастеров синхронного плавания и попробовать себя в этом красивом виде спорта. Мастер-класс проводят призеры чемпионата России.',
      image: '/images/events/synchronized-masterclass.png',
      date: new Date('2024-06-20'),
      location: 'Большой бассейн',
      isUpcoming: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  await db.collection('events').insertMany(events)

  // Seed news
  const news: Omit<NewsItem, '_id'>[] = [
    {
      title: 'Открыт набор на летние интенсивы',
      slug: 'nabor-letnie-intensivy',
      excerpt: 'Успейте записаться на летние интенсивные курсы плавания для детей всех возрастов',
      content: 'Дорогие родители! Мы рады сообщить, что открыт набор на летние интенсивные курсы плавания. Программа рассчитана на 2 недели ежедневных занятий и позволяет быстро освоить базовые навыки плавания или значительно улучшить технику. Количество мест ограничено, записывайтесь заранее!',
      image: '/images/news/summer-intensive.png',
      publishedAt: new Date('2024-05-15'),
      isPublished: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: 'Наши воспитанники — призеры городских соревнований',
      slug: 'prizery-gorodskih-sorevnovaniy',
      excerpt: 'Поздравляем юных пловцов с отличными результатами на городском первенстве',
      content: 'С гордостью сообщаем, что наши воспитанники заняли призовые места на городском первенстве по плаванию среди детей. Золото в категории 8-10 лет завоевала Анна Петрова, серебро — Михаил Сидоров. Поздравляем ребят и их тренеров!',
      image: '/images/news/competition-winners.png',
      publishedAt: new Date('2024-05-10'),
      isPublished: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: 'Новое оборудование в бассейне',
      slug: 'novoe-oborudovanie',
      excerpt: 'Мы обновили систему очистки воды и добавили новые тренажеры',
      content: 'В нашем центре установлена новейшая система очистки воды, которая обеспечивает кристальную чистоту и безопасность для самых маленьких пловцов. Также мы приобрели современные тренажеры для сухого плавания, которые помогут нашим спортсменам улучшить технику.',
      image: '/images/news/new-equipment.png',
      publishedAt: new Date('2024-05-01'),
      isPublished: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  await db.collection('news').insertMany(news)

  // Seed gallery albums
  const albums: Omit<GalleryAlbum, '_id'>[] = [
    {
      title: 'Соревнования 2024',
      slug: 'sorevnovaniya-2024',
      description: 'Фотографии с весенних соревнований',
      coverImage: '/images/gallery/competition-2024/cover.png',
      photos: [
        { _id: new ObjectId(), url: '/images/gallery/competition-2024/1.png', caption: 'Старт заплыва', order: 1 },
        { _id: new ObjectId(), url: '/images/gallery/competition-2024/2.png', caption: 'Награждение победителей', order: 2 },
        { _id: new ObjectId(), url: '/images/gallery/competition-2024/3.png', caption: 'Общее фото участников', order: 3 },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: 'Занятия малышей',
      slug: 'zanyatiya-malyshey',
      description: 'Грудничковое плавание и раннее обучение',
      coverImage: '/images/gallery/baby-classes/cover.png',
      photos: [
        { _id: new ObjectId(), url: '/images/gallery/baby-classes/1.png', caption: 'Первое погружение', order: 1 },
        { _id: new ObjectId(), url: '/images/gallery/baby-classes/2.png', caption: 'Занятие с мамой', order: 2 },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: 'Наш центр',
      slug: 'nash-centr',
      description: 'Фотографии бассейнов и помещений',
      coverImage: '/images/gallery/our-center/cover.png',
      photos: [
        { _id: new ObjectId(), url: '/images/gallery/our-center/1.png', caption: 'Большой бассейн', order: 1 },
        { _id: new ObjectId(), url: '/images/gallery/our-center/2.png', caption: 'Детский бассейн', order: 2 },
        { _id: new ObjectId(), url: '/images/gallery/our-center/3.png', caption: 'Раздевалки', order: 3 },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  await db.collection('gallery').insertMany(albums)

  // Seed schedule
  const scheduleItems: Omit<ScheduleItem, '_id'>[] = [
    // Monday
    { directionId: directionIds[0], directionName: 'Грудничковое плавание', dayOfWeek: 0, startTime: '10:00', endTime: '11:00', ageGroup: '2 мес - 1 год', trainer: 'Иванова А.С.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[2], directionName: 'Плавание для дошкольников', dayOfWeek: 0, startTime: '15:00', endTime: '16:00', ageGroup: '3-4 года', trainer: 'Петров И.В.', pool: 'Средний бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[3], directionName: 'Спортивное плавание', dayOfWeek: 0, startTime: '17:00', endTime: '19:00', ageGroup: '8-10 лет', trainer: 'Сидоров М.А.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[6], directionName: 'Водное поло', dayOfWeek: 0, startTime: '18:00', endTime: '20:00', ageGroup: '10-14 лет', trainer: 'Козлов Д.Н.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    // Tuesday
    { directionId: directionIds[1], directionName: 'Раннее плавание', dayOfWeek: 1, startTime: '10:00', endTime: '11:00', ageGroup: '1-2 года', trainer: 'Иванова А.С.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[4], directionName: 'Синхронное плавание', dayOfWeek: 1, startTime: '16:00', endTime: '18:00', ageGroup: '7-10 лет', trainer: 'Волкова Е.П.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[7], directionName: 'Прыжки в воду', dayOfWeek: 1, startTime: '17:00', endTime: '19:00', ageGroup: '8-12 лет', trainer: 'Орлов С.К.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    // Wednesday
    { directionId: directionIds[0], directionName: 'Грудничковое плавание', dayOfWeek: 2, startTime: '10:00', endTime: '11:00', ageGroup: '2 мес - 1 год', trainer: 'Иванова А.С.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[5], directionName: 'Аквааэробика', dayOfWeek: 2, startTime: '17:00', endTime: '18:00', ageGroup: '10-14 лет', trainer: 'Морозова Л.И.', pool: 'Средний бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[6], directionName: 'Водное поло', dayOfWeek: 2, startTime: '18:00', endTime: '20:00', ageGroup: '10-14 лет', trainer: 'Козлов Д.Н.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    // Thursday
    { directionId: directionIds[1], directionName: 'Раннее плавание', dayOfWeek: 3, startTime: '10:00', endTime: '11:00', ageGroup: '1-2 года', trainer: 'Иванова А.С.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[4], directionName: 'Синхронное плавание', dayOfWeek: 3, startTime: '16:00', endTime: '18:00', ageGroup: '7-10 лет', trainer: 'Волкова Е.П.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[7], directionName: 'Прыжки в воду', dayOfWeek: 3, startTime: '17:00', endTime: '19:00', ageGroup: '8-12 лет', trainer: 'Орлов С.К.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    // Friday
    { directionId: directionIds[0], directionName: 'Грудничковое плавание', dayOfWeek: 4, startTime: '10:00', endTime: '11:00', ageGroup: '2 мес - 1 год', trainer: 'Иванова А.С.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[5], directionName: 'Аквааэробика', dayOfWeek: 4, startTime: '17:00', endTime: '18:00', ageGroup: '10-14 лет', trainer: 'Морозова Л.И.', pool: 'Средний бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[6], directionName: 'Водное поло', dayOfWeek: 4, startTime: '18:00', endTime: '20:00', ageGroup: '10-14 лет', trainer: 'Козлов Д.Н.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    // Saturday
    { directionId: directionIds[1], directionName: 'Раннее плавание', dayOfWeek: 5, startTime: '10:00', endTime: '11:00', ageGroup: '1-2 года', trainer: 'Иванова А.С.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[8], directionName: 'Подводное плавание', dayOfWeek: 5, startTime: '12:00', endTime: '14:00', ageGroup: '10-14 лет', trainer: 'Рыбаков А.П.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[4], directionName: 'Синхронное плавание', dayOfWeek: 5, startTime: '16:00', endTime: '18:00', ageGroup: '7-10 лет', trainer: 'Волкова Е.П.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    // Sunday
    { directionId: directionIds[8], directionName: 'Подводное плавание', dayOfWeek: 6, startTime: '12:00', endTime: '14:00', ageGroup: '10-14 лет', trainer: 'Рыбаков А.П.', pool: 'Большой бассейн', createdAt: new Date(), updatedAt: new Date() },
    { directionId: directionIds[9], directionName: 'Лечебное плавание', dayOfWeek: 6, startTime: '10:00', endTime: '12:00', ageGroup: '3-14 лет', trainer: 'Здоровцева Н.М.', pool: 'Малый бассейн', createdAt: new Date(), updatedAt: new Date() },
  ]

  await db.collection('schedule').insertMany(scheduleItems)

  // Seed contact info
  const contactInfo: Omit<ContactInfo, '_id'> = {
    address: 'г. Москва, ул. Водная, д. 42',
    phone: '+7 (495) 123-45-67',
    email: 'info@h2oshki.ru',
    workingHours: 'Пн-Сб: 8:00-21:00, Вс: 9:00-18:00',
    mapCoordinates: { lat: 55.7558, lng: 37.6173 },
    socialLinks: {
      vk: 'https://vk.com/h2oshki',
      telegram: 'https://t.me/h2oshki',
      whatsapp: 'https://wa.me/74951234567',
    },
    updatedAt: new Date(),
  }

  await db.collection('contacts').insertOne(contactInfo)

  console.log('Database seeded successfully!')
}
