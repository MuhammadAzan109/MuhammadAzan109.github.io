// All site content lives here. Edit this file to update the portfolio.
export const profile = {
  name: 'Muhammad Azan',
  headline: 'Technical Research Analyst | Data Analytics | Business Intelligence | AI & Machine Learning',
  tagline: 'Turning raw data into clear decisions.',
  location: 'Peshawar, Pakistan',
  email: 'azanazam108@gmail.com',
  github: 'https://github.com/MuhammadAzan109',
  linkedin: 'https://www.linkedin.com/in/muhammad-azan-114385446/',
  cv: 'Muhammad_Azan_Resume.pdf',
}

export const nav = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Research', 'Education', 'Contact']

export const about = [
  'I hold a BSc in Data Science from the University of Engineering and Technology, Peshawar (2021–2025). My background combines analytical research, data science, and practical problem-solving across varied project areas.',
  'As a Research Analyst at Creatics, I work with data from different domains: cleaning and structuring datasets, conducting exploratory and statistical analysis, and translating findings into clear reports and dashboards. My day-to-day toolkit includes Python, SQL, Power BI, Tableau, and Excel.',
  'My independent projects span business intelligence, predictive modelling, web data collection, and machine learning. I am interested in using evidence, analytical thinking, and technology to help organisations understand complex problems and make better-informed decisions.',
]

export const experience = [
  {
    title: 'Research Analyst',
    org: 'Creatics',
    period: 'Oct 2024 – Present',
    points: [
      'Analysed complex research projects and delivered insights that improved research accuracy and decision-making.',
      'Built structured analytical reports, data summaries and insights for client evaluation.',
      'Ran exploratory and statistical analysis to identify performance drivers and trends across multiple domains.',
    ],
    tools: [] as string[],
  },
  {
    title: 'Research Analyst Intern',
    org: 'Creatics',
    period: 'Jul 2024 – Oct 2024',
    points: [
      'Worked on 4+ data analysis and machine learning projects, cleaning and processing 10k+ records to produce actionable insights.',
    ],
    tools: ['Python', 'SQL', 'Power BI'],
  },
]

const gh = (r: string) => `https://github.com/MuhammadAzan109/${r}`
export type Project = {
  title: string; blurb: string; tags: string[]; points: string[]; repo?: string; demo?: string; kind: 'bars' | 'scatter' | 'net' | 'line' | 'table'
}
// To add a project, append an object here. Leave `repo`/`demo` out if there is no link.
export const projects: Project[] = [
  {
    title: 'Airline Flight Delay Dashboard',
    blurb: 'Delay, cancellation and diversion analysis across U.S. airlines, with SQL-based KPIs in Power BI.',
    tags: ['SQL Server', 'Power BI', 'Python'],
    points: ['32M+ flight records across 20+ U.S. airlines', 'Quantified $5B+ in potential losses', 'Late Aircraft and Carrier Delays were the key contributors'],
    repo: gh('Airlines-Delay-Analysis-Project'), kind: 'bars',
  },
  {
    title: 'Radiopharmaceutical Biodistribution (CNN)',
    blurb: 'CNN-based medical image classification investigating radiopharmaceutical biodistribution and effects on non-targeted tissues.',
    tags: ['Python', 'TensorFlow', 'Keras', 'DICOM'],
    points: ['Processed DICOM images', 'About 91–92% average accuracy under five-fold cross-validation'],
    repo: gh('Bio-distribution-of-Radiopharmaceuticals-and-their-effect-on-non-targeted-tissues'), kind: 'net',
  },
  {
    title: 'Marketing Impact on Sales',
    blurb: 'Multiple linear regression on how marketing channels relate to product sales.',
    tags: ['Python', 'scikit-learn', 'Plotly', 'Seaborn'],
    points: ['200+ advertising records', 'R² of 0.89 (train) and 0.86 (test)', 'Affiliate Marketing and Billboards identified as key channels'],
    repo: gh('Sales_Analysis_Project'), kind: 'line',
  },
  {
    title: 'eBay Mobile Phones Scraper & Analysis',
    blurb: 'Web scraper and price analysis of Apple and Samsung phone listings.',
    tags: ['Python', 'Requests', 'BeautifulSoup', 'Pandas', 'Matplotlib'],
    points: ['Scraped 1,000+ listings', 'Compared brand pricing and found $200+ price gaps'],
    kind: 'table',
  },
  {
    title: 'Movie Budget vs. Gross Revenue',
    blurb: 'Exploratory analysis of the drivers of movie revenue.',
    tags: ['Python', 'Pandas', 'NumPy', 'Seaborn'],
    points: ['5,000+ movies analysed', 'Correlation of 0.74 between budget and gross earnings'],
    repo: gh('Movie-Correlation-Analysis-'), kind: 'scatter',
  },
  {
    title: 'COVID-19 Data Analysis',
    blurb: 'SQL analysis of global cases, deaths and vaccination trends.',
    tags: ['SQL', 'Python'],
    points: ['Explores global patterns in cases, deaths and vaccinations'],
    repo: gh('Covid_analysis_project'), kind: 'line',
  },
  {
    title: 'Apple App Store Analysis',
    blurb: 'Exploratory SQL analysis of app genres, pricing, languages, descriptions and user ratings.',
    tags: ['SQL'],
    points: ['Covers genres, pricing, supported languages and ratings'],
    repo: gh('Apple_Store_Analysis_SQL'), kind: 'bars',
  },
]

export const skills = [
  { group: 'Programming', items: ['Python', 'SQL'] },
  { group: 'Libraries', items: ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn', 'Plotly'] },
  { group: 'Business intelligence and visualisation', items: ['Power BI', 'Tableau', 'Excel'] },
  { group: 'Databases', items: ['MySQL', 'SQL Server'] },
  { group: 'Analytical methods', items: ['Data cleaning', 'Exploratory analysis', 'Regression analysis', 'Dashboarding', 'Report automation'] },
  { group: 'Working style', items: ['Communication', 'Team collaboration', 'Analytical thinking', 'Problem solving'] },
]

export const research = [
  { title: 'Machine learning for medical imaging', text: 'A CNN classifier for radiopharmaceutical biodistribution images, evaluated with five-fold cross-validation.' },
  { title: 'Predictive and statistical modelling', text: 'Regression models for sales drivers, and correlation analysis of movie revenue.' },
  { title: 'Public health data analysis', text: 'SQL analysis of global COVID-19 cases, deaths and vaccination trends.' },
  { title: 'Data-driven decision-making', text: 'Dashboards and reports for client evaluation, including a 32M-record airline delay analysis.' },
]

export const education = {
  school: 'University of Engineering and Technology, Peshawar',
  degree: 'Bachelor of Science in Data Science',
  period: 'Sep 2021 – Sep 2025',
  note: 'CGPA 3.31',
}

export const certs = [
  { name: 'Advanced Python Programming and Applications', by: 'CERTNEXUS' },
  { name: 'Power BI Essentials', by: 'LinkedIn Learning' },
  { name: 'SQL Server Reporting Services', by: 'LinkedIn Learning' },
]
