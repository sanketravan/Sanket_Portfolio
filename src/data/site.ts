export const siteConfig = {
  name: 'Sanket Ravan',
  role: 'Data Science Engineer | Python Developer | Machine Learning',
  location: 'Kolhapur, India',
  email: 'sanketravan007@gmail.com',
  phone: '+91 7888096484',
  githubUrl: 'https://github.com/sanketravan',
  linkedinUrl: 'https://www.linkedin.com/in/sanketravan07',
  resumePath: '/assets/Sanket_Ravan_Resume.pdf',
  resumeFileName: 'Sanket_Ravan_Resume.pdf',
  profileImagePath: '/assets/profile.jpg',
  canonicalUrl: 'https://sanketravan.dev',
  availability: true,
  availabilityText: 'Open to Data Science, Python and Machine Learning roles.',
  summary:
    'An aspiring Data Science and Python Developer with hands-on experience in Machine Learning, Artificial Intelligence and data analysis. Proficient in Python, TensorFlow, Flask, SQL and scikit-learn with strong analytical, problem-solving and software development skills. Passionate about building intelligent applications and leveraging data-driven technologies to solve real-world challenges.',
};

export const navItems = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
] as const;

export const skillGroups = [
  { name: 'Programming Languages', items: ['Python', 'R', 'Java', 'JavaScript', 'HTML', 'CSS'] },
  { name: 'Data Science / Machine Learning', items: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'NLP', 'Deep Learning'] },
  { name: 'Frameworks', items: ['Django', 'Flask', 'Streamlit'] },
  { name: 'Web Development', items: ['React.js', 'Node.js', 'Express.js', 'REST APIs'] },
  { name: 'Databases', items: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB'] },
  { name: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'GitHub Actions', 'Azure', 'Power BI', 'Tableau', 'Excel', 'VS Code', 'Google Colab'] },
  { name: 'Applied Workflows', items: ['EEG', 'CNNs', 'NLTK', 'TF-IDF', 'OpenCV', 'Caffe', 'ResNet-101', 'Stable Diffusion'] },
];

export const profileAreas = ['Python', 'Machine Learning', 'Data Analytics', 'NLP', 'Deep Learning', 'Computer Vision', 'Generative AI', 'Web Development', 'Cloud / DevOps'];

export const education = [
  { school: 'D. Y. Patil College of Engineering and Technology', credential: 'B.Tech — Computer Science and Engineering (Data Science)', place: 'Kasaba Bawada, Kolhapur', years: '2022 – 2026', score: 'CGPA: 7.72' },
  { school: 'M.R. Jr. College, Gadhinglaj', credential: 'HSC — Science', place: 'Gadhinglaj', years: '2021 – 2022', score: 'Percentage: 72.83%' },
  { school: 'Sou. V. D. Shinde Highschool, Gadhinglaj', credential: 'SSC', place: 'Gadhinglaj', years: '2019 – 2020', score: 'Percentage: 90.00%' },
];

export const timeline = [
  { year: '2024', title: 'Softron Pvt Ltd', detail: 'ML Engineer Intern' },
  { year: '2025', title: 'IIT Bombay EdTech', detail: 'EDA Intern' },
  { year: '2026', title: 'B.Tech CSE — Data Science', detail: 'D. Y. Patil College of Engineering and Technology' },
  { year: 'Current goal', title: 'Data Science Engineer / Python / Machine Learning', detail: 'Open to opportunities' },
];

export function isVerifiedUrl(url?: string | null): url is string {
  return Boolean(url && /^https?:\/\//.test(url) && !url.includes('REPLACE_WITH'));
}