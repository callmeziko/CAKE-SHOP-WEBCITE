// Product Database
const products = {
  // ===== RUNNING SHOES =====
  'nike-pegasus-39': {
    id: 'nike-pegasus-39',
    title: 'Nike Air Zoom Pegasus 39',
    price: 120,
    description: 'The perfect balance of speed and comfort for your daily runs.',
    images: [
      'img\running\nike\nike-pegasus-40.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Nike'
  },
  'nike-air-max-1': {
    id: 'nike-air-max-1',
    title: 'Nike Air Max 1',
    price: 75,
    description: 'Classic sneaker with visible air cushioning technology.',
    images: [
      'img/running/nike/nike-air-max-1.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Nike'
  },
  'nike-vaporfly-next': {
    id: 'nike-vaporfly-next',
    title: 'Nike Vaporfly Next%',
    price: 65,
    description: 'High-performance racing shoe with carbon fiber plate.',
    images: [
      'img/running/nike/nike-vaporfly-next.png'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Nike'
  },
  'adidas-ultraboost-light': {
    id: 'adidas-ultraboost-light',
    title: 'Adidas Ultraboost Light',
    price: 190,
    description: 'Premium running shoes with responsive cushioning.',
    images: [
      'img/running/adidas/adidas-ultraboost-light.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Adidas'
  },
  'asics-novablast-3': {
    id: 'asics-novablast-3',
    title: 'Asics Novablast 3',
    price: 140,
    description: 'Energetic bounce with FlyteFoam Blast cushioning for explosive takeoffs.',
    images: [
      'img/running/asics/asics-novablast-3.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Asics'
  },
  'asics-gel-kayano-30': {
    id: 'asics-gel-kayano-30',
    title: 'Asics Gel-Kayano 30',
    price: 160,
    description: 'Premium stability shoe with Dynamic DuoMax support system.',
    images: [
      'img/running/asics/asics-gel-kayano-30.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Asics'
  },
  

  // ===== WALKING SHOES =====
  'nike-tanjun': {
    id: 'nike-tanjun',
    title: 'Nike Tanjun',
    price: 65,
    description: 'Simple, comfortable shoes for everyday wear.',
    images: [
      'img/walking/nike/nike-tanjun.png'
    ],
    sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
    brand: 'Nike'
  },
  'adidas-cloudfoam-pure': {
    id: 'adidas-cloudfoam-pure',
    title: 'Adidas Cloudfoam Pure 2.0',
    price: 70,
    description: 'Ultra-soft cushioning for all-day comfort.',
    images: [
      'img/walking/adidas/adidas-cloudfoam-pure-2.0.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
    brand: 'Adidas'
  },
  'adidas-lite-racer': {
    id: 'adidas-lite-racer',
    title: 'Adidas Lite Racer Adapt 5.0',
    price: 60,
    description: 'Lightweight and flexible for natural movement.',
    images: [
      'img/walking/adidas/adidas-lite-racer-adapt-5.0.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Adidas'
  },
  'puma-pacer-future': {
    id: 'puma-pacer-future',
    title: 'Puma Pacer Future',
    price: 70,
    description: 'Stylish and comfortable walking shoes.',
    images: [
      'img/walking/puma/puma-pacer-future.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
    brand: 'Puma'
  },
  'puma-flyer-runner': {
    id: 'puma-flyer-runner',
    title: 'Puma Flyer Runner',
    price: 60,
    description: 'Classic running-inspired walking shoes.',
    images: [
      'img/walking/puma/puma-flyer-runner.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Puma'
  },
  'puma-graviton-pro': {
    id: 'puma-graviton-pro',
    title: 'Puma Graviton Pro',
    price: 80,
    description: 'Stable and supportive walking shoes.',
    images: [
      'img/walking/puma/puma-graviton-pro.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
    brand: 'Puma'
  },

  // ===== BASKETBALL SHOES =====
  'nike-lebron-witness-7': {
    id: 'nike-lebron-witness-7',
    title: 'Nike LeBron Witness 7',
    price: 110,
    description: 'Court-ready shoes with responsive cushioning.',
    images: [
      'img/basketball/nike/nike-lebron-witness-7.png'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13'],
    brand: 'Nike'
  },
  'nike-giannis-immortality-2': {
    id: 'nike-giannis-immortality-2',
    title: 'Nike Giannis Immortality 2',
    price: 85,
    description: 'Designed for powerful gameplay with responsive cushioning.',
    images: [
      'img/basketball/nike/nike-giannis-immortality-2.png'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Nike'
  },
  'adidas-dame-8': {
    id: 'adidas-dame-8',
    title: 'Adidas Dame 8',
    price: 130,
    description: 'Built for quick, explosive play on the court.',
    images: [
      'img/basketball/adidas/adidas-dame-8.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Adidas'
  },
  'adidas-harden-vol-7': {
    id: 'adidas-harden-vol-7',
    title: 'Adidas Harden Vol. 7',
    price: 160,
    description: 'Engineered for signature step-back moves.',
    images: [
      'img/basketball/adidas/adidas-harden-vol-7.png'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Adidas'
  },
  'puma-mb-02': {
    id: 'puma-mb-02',
    title: 'Puma MB.02',
    price: 130,
    description: 'Signature shoe with futuristic design and responsive cushioning.',
    images: [
      'img/basketball/puma/puma-mb-02.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Puma'
  },
  'puma-rise-nitro': {
    id: 'puma-rise-nitro',
    title: 'Puma Rise Nitro',
    price: 125,
    description: 'Explosive cushioning for vertical leaps and quick cuts.',
    images: [
      'img/basketball/puma/puma-rise-nitro.png'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Puma'
  },
  'puma-court-rider-chaos': {
    id: 'puma-court-rider-chaos',
    title: 'Puma Court Rider Chaos',
    price: 110,
    description: 'Designed for quick guards who dominate the court.',
    images: [
      'img/basketball/puma/puma-court-rider-chaos.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Puma'
  },

  // ===== TRAINING SHOES =====
  'nike-metcon-8': {
    id: 'nike-metcon-8',
    title: 'Nike Metcon 8',
    price: 140,
    description: 'The gold standard for cross-training shoes.',
    images: [
      'img/training/nike/nike-metcon-8.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Nike'
  },
  'nike-air-max-alpha-trainer': {
    id: 'nike-air-max-alpha-trainer',
    title: 'Nike Air Max Alpha Trainer 5',
    price: 90,
    description: 'Stable base for weight training with visible Air cushioning.',
    images: [
      'img/training/nike/nike-air-max-alpha-trainer-5.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Nike'
  },
  'adidas-dropset-trainer': {
    id: 'adidas-dropset-trainer',
    title: 'Adidas Dropset Trainer',
    price: 130,
    description: 'Versatile trainer for all aspects of your workout.',
    images: [
      'img/training/adidas/adidas-dropset-trainer.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Adidas'
  },
  'adidas-powerlift-5': {
    id: 'adidas-powerlift-5',
    title: 'Adidas Powerlift 5',
    price: 120,
    description: 'Designed for heavy lifting with a stable platform.',
    images: [
      'img/training/adidas/adidas-powerlift-5.png'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    brand: 'Adidas'
  },
  'puma-fuse-2': {
    id: 'puma-fuse-2',
    title: 'Puma Fuse 2.0',
    price: 100,
    description: 'Hybrid training shoe for gym and street.',
    images: [
      'img/training/puma/puma-fuse-2.0.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Puma'
  },
  'puma-pwrframe-tr': {
    id: 'puma-pwrframe-tr',
    title: 'Puma PWRFrame TR',
    price: 110,
    description: 'Supportive training shoe with responsive cushioning.',
    images: [
      'img/training/puma/puma-pwrframe-tr.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
    brand: 'Puma'
  },
  'puma-pure-xt': {
    id: 'puma-pure-xt',
    title: 'Puma Pure XT',
    price: 95,
    description: 'Minimalist training shoe for natural movement.',
    images: [
      'img/training/puma/puma-pure-xt.png'
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    brand: 'Puma'
  }
};