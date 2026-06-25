export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Solutions' },
  { href: '#features', label: 'Features' },
  { href: '#blog', label: 'Insights' },
]

export const heroStats = [
  { value: '12K+', label: 'Farmers served' },
  { value: '8', label: 'States covered' },
  { value: '98%', label: 'Uptime' },
]

export const aboutPillars = [
  {
    title: 'Artificial Intelligence',
    description: 'Crop advisory, disease detection, and yield prediction powered by ML models.',
    icon: 'ai',
  },
  {
    title: 'IoT Sensors',
    description: 'Real-time soil, weather, and crop health data from affordable field sensors.',
    icon: 'iot',
  },
  {
    title: 'Market Intelligence',
    description: 'Live mandi prices, demand forecasting, and direct buyer connections.',
    icon: 'market',
  },
  {
    title: 'Farmer Community',
    description: 'Peer knowledge exchange, expert Q&A, and regional crop networks.',
    icon: 'community',
  },
]

export const services = [
  {
    number: '01',
    title: 'AI Crop Advisory',
    description: 'Get personalized recommendations for irrigation, fertilization, and pest control based on your specific crop, soil, and location data.',
    badge: 'Powered by ML',
    icon: 'advisory',
  },
  {
    number: '02',
    title: 'IoT Farm Monitoring',
    description: 'Deploy low-cost sensors across your fields and monitor soil moisture, pH, temperature, and crop stress remotely from your phone.',
    badge: 'Real-time',
    icon: 'monitor',
  },
  {
    number: '03',
    title: 'Mandi Price Tracker',
    description: 'Track live market prices across 200+ mandis in India. Set price alerts and compare rates before deciding when and where to sell.',
    badge: 'Live data',
    icon: 'market',
  },
  {
    number: '04',
    title: 'Farmer Community',
    description: 'Connect with 12,000+ farmers. Share experiences, ask crop-specific questions, and access regional knowledge from peers and agronomists.',
    badge: '12K+ members',
    icon: 'community',
  },
  {
    number: '05',
    title: 'Government Scheme Finder',
    description: 'Discover PM-KISAN, crop insurance, subsidy, and credit schemes you qualify for — automatically matched to your profile and location.',
    badge: '300+ schemes',
    icon: 'scheme',
  },
  {
    number: '06',
    title: 'Yield Forecasting',
    description: 'Predict harvest yield up to 8 weeks in advance using satellite imagery, historical data, and regional weather patterns.',
    badge: 'Satellite + AI',
    icon: 'forecast',
  },
]

export const steps = [
  {
    title: 'Connect',
    description: 'Register your farm, crop type, and location. Install IoT sensors or use satellite data — no hardware required to start.',
  },
  {
    title: 'Monitor',
    description: 'Your dashboard updates in real time with soil health, weather forecasts, and early stress alerts for your specific fields.',
  },
  {
    title: 'Analyze',
    description: "KhetHub's AI engine processes your farm data and generates crop-specific advisory reports and market timing recommendations.",
  },
  {
    title: 'Act',
    description: 'Follow actionable advice, track your inputs and outcomes, and connect with buyers when your crop is ready to sell.',
  },
]

export const features = [
  {
    label: 'Mandi Intelligence',
    title: 'Know the right price before you sell',
    description: 'Real-time crop prices across 200+ mandis, updated every 30 minutes from government APIs. Set price alerts via SMS so you never miss peak rates.',
    variant: 'prices',
    reverse: false,
  },
  {
    label: 'AI Advisory',
    title: 'Your personal agronomist, always on',
    description: 'Ask crop questions in Hindi or English and get science-backed advice in seconds — disease diagnosis, irrigation schedules, fertilizer dosage, and more.',
    variant: 'chat',
    reverse: true,
  },
  {
    label: 'IoT Dashboard',
    title: "Your farm's vital signs, live",
    description: 'Monitor soil moisture, temperature, pH, and NPK levels across multiple fields from a single dashboard. Get automated alerts before problems become crop loss.',
    variant: 'dashboard',
    reverse: false,
  },
]

export const impactStats = [
  { value: '12K+', label: 'Farmers on platform' },
  { value: '8', label: 'States covered' },
  { value: '₹42Cr', label: 'Additional farmer income unlocked' },
  { value: '38%', label: 'Average input cost reduction' },
]

export const testimonials = [
  {
    quote: "KhetHub's mandi tracker alone saved me from selling at the wrong time. I waited 4 days after their price alert and got ₹180 more per quintal for my wheat.",
    name: 'Ramesh Verma',
    role: 'Wheat farmer · Haridwar, Uttarakhand',
  },
  {
    quote: 'We integrated KhetHub APIs into our procurement system. The yield forecasting data has cut our sourcing risk by nearly 30% and improved planning horizon by weeks.',
    name: 'Priya Sharma',
    role: 'Procurement Head · AgroLinks Pvt. Ltd.',
  },
  {
    quote: 'As a researcher, the ground-truth soil and crop data KhetHub collects is invaluable. It is the kind of structured agricultural dataset India has needed for a long time.',
    name: 'Dr. Anil Kumar',
    role: 'Researcher · ICAR-IARI, New Delhi',
  },
]

export const blogPosts = [
  {
    tag: 'Precision Farming',
    title: 'How IoT sensors are reducing water usage by 40% in Punjab fields',
    meta: 'KhetHub Research · Jun 18, 2026',
    emoji: '🌾',
    tone: 't1',
  },
  {
    tag: 'Market Intelligence',
    title: 'Kharif 2026 outlook: Which crops will see the best mandi prices this season',
    meta: 'Market Desk · Jun 10, 2026',
    emoji: '📊',
    tone: 't2',
  },
  {
    tag: 'AI & AgriTech',
    title: "Crop disease detection using smartphone cameras — what's now possible",
    meta: 'Tech Team · May 29, 2026',
    emoji: '🤖',
    tone: 't3',
  },
]

export const faqs = [
  {
    question: 'Is KhetHub free for small farmers?',
    answer: 'Yes. The core features — mandi price tracker, AI advisory chatbot, and community forum — are completely free. Advanced IoT monitoring and custom yield forecasting are available on paid plans starting at ₹299/month.',
  },
  {
    question: 'Does it work in Hindi?',
    answer: 'Fully. KhetHub supports Hindi, English, Punjabi, Marathi, and Telugu. The AI chatbot understands natural spoken-language queries in all supported languages.',
  },
  {
    question: 'Do I need IoT hardware to use KhetHub?',
    answer: 'No. You can access all advisory, market, and community features with just your smartphone. IoT sensors enhance the monitoring experience but are entirely optional.',
  },
  {
    question: 'How accurate is the yield forecasting?',
    answer: 'Our models achieve 87–92% accuracy in 6-week yield forecasts for major Kharif and Rabi crops, validated against 3 seasons of ground-truth data across 8 Indian states.',
  },
  {
    question: 'Can agri-businesses access KhetHub data via API?',
    answer: 'Yes. We offer a business API for procurement companies, agri-fintech, and research institutions. Contact us for enterprise pricing and data licensing terms.',
  },
]

export const contactDetails = [
  {
    label: 'COER University, Roorkee, Uttarakhand 247667',
    icon: 'location',
  },
  {
    label: 'hello@khethub.in',
    icon: 'mail',
  },
  {
    label: '+91 8218076848',
    icon: 'phone',
  },
]

export const footerColumns = [
  {
    title: 'Platform',
    links: ['AI Advisory', 'IoT Monitoring', 'Mandi Prices', 'Yield Forecast', 'Community'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['API Docs', 'Knowledge Base', 'Scheme Finder', 'Privacy Policy', 'Terms of Use'],
  },
]
