export type CaseStudy = {
  overview: string;
  problem: string;
  objective: string;
  approach: string;
  architecture: string[];
  implementation: string;
  keyFeatures: string[];
  results: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  githubUrl: string | null;
  liveUrl: string | null;
  image: string;
  screenshots: string[];
  architecture: string[];
  technologies: string[];
  categories: string[];
  featured: boolean;
  order: number;
  year: number;
  caseStudy: CaseStudy;
  internship?: string;
};

const placeholder = (slug: string) => `/assets/projects/${slug}/main.svg`;
const study = (overview: string, problem: string, objective: string, approach: string, technologies: string[], architecture: string[], implementation: string, keyFeatures: string[]): CaseStudy => ({
  overview, problem, objective, approach, architecture, implementation, keyFeatures,
  results: 'No performance metrics or business impact were provided in the source brief.',
});

export const projects: Project[] = [
  {
    id: 'iitb-project', title: 'IITB Project — Educational Data Analysis', slug: 'iitb-project',
    description: 'Educational data analysis and machine learning project developed during the IIT Bombay EdTech internship, focused on the impact of feedback on cognitive and affective measures.',
    longDescription: 'A multimodal educational data analysis project combining preprocessing, exploratory analysis, feature engineering and predictive analysis.',
    githubUrl: 'https://github.com/sanketravan/IITB_Project', liveUrl: null, image: placeholder('iitb-project'), screenshots: [], architecture: ['Multimodal datasets', 'Preprocessing', 'Feature engineering', 'EDA', 'XGBoost predictive analysis'],
    technologies: ['Python', 'EEG', 'CNNs', 'XGBoost', 'Matplotlib', 'Scikit-learn'], categories: ['Data Science', 'Machine Learning', 'Educational Data Analysis'], featured: true, order: 1, year: 2025, internship: 'IIT Bombay EdTech Project',
    caseStudy: study('Educational data analysis and machine learning developed during the IIT Bombay EdTech internship.', 'Understand the impact of feedback across cognitive and affective measures in multimodal educational data.', 'Prepare the data and apply predictive analysis to explore those relationships.', 'Data preprocessing, feature engineering, EDA and XGBoost predictive analysis.', ['Python', 'EEG', 'CNNs', 'XGBoost', 'Matplotlib', 'Scikit-learn'], ['Multimodal datasets', 'Data preprocessing', 'Feature engineering', 'EDA', 'Predictive analysis'], 'The brief identifies a multimodal workflow with XGBoost and analysis visualized with Matplotlib.', ['Data preprocessing', 'Feature engineering', 'Exploratory data analysis', 'Predictive analysis']),
  },
  {
    id: 'fake-reviews', title: 'Fake Reviews Detection', slug: 'fake-review-detection',
    description: 'Machine learning-based fake review detection for e-commerce electronic products using NLP and text classification techniques.',
    longDescription: 'A Softron internship-related project using text processing, TF-IDF vectorization and XGBoost for predictive modeling.',
    githubUrl: 'https://github.com/sanketravan/Fake_Reviews_Detect_Softron', liveUrl: null, image: placeholder('fake-review-detection'), screenshots: [], architecture: ['Review text', 'Preprocessing', 'TF-IDF vectorization', 'XGBoost classifier'],
    technologies: ['Python', 'NLP', 'TF-IDF', 'XGBoost', 'NLTK', 'Scikit-learn'], categories: ['Machine Learning', 'NLP', 'Data Science', 'Python'], featured: true, order: 2, year: 2024, internship: 'Softron Internship Related Project',
    caseStudy: study('An NLP-based classification system for fake reviews on e-commerce electronic products.', 'Identify potentially fake reviews in product feedback text.', 'Transform review text into useful features for a predictive model.', 'Preprocessing, feature engineering, EDA, TF-IDF vectorization and XGBoost predictive modeling.', ['Python', 'NLP', 'TF-IDF', 'XGBoost', 'NLTK', 'Scikit-learn'], ['Review text', 'NLP preprocessing', 'TF-IDF features', 'XGBoost modeling'], 'NLTK and scikit-learn support the text-processing and modeling workflow described in the brief.', ['Text preprocessing', 'Feature engineering', 'TF-IDF vectorization', 'Predictive modeling']),
  },
  {
    id: 'ecommerce-segmentation', title: 'E-Commerce Customer Segmentation', slug: 'ecommerce-segmentation',
    description: 'A Flask-based machine learning system for customer segmentation using clustering techniques and visual analytics.',
    longDescription: 'A Python and Flask application that brings clustering and visual analytics together for customer segmentation.',
    githubUrl: 'https://github.com/sanketravan/E-Commerce_Customer-_Segmentation', liveUrl: null, image: placeholder('ecommerce-segmentation'), screenshots: [], architecture: ['Customer data', 'Clustering workflow', 'Visual analytics', 'Flask interface'],
    technologies: ['Python', 'Flask', 'Machine Learning'], categories: ['Data Science', 'Machine Learning', 'Python', 'Web Development'], featured: true, order: 3, year: 2024,
    caseStudy: study('A Flask-based machine learning system for e-commerce customer segmentation.', 'Organize customer data into useful segments using clustering techniques.', 'Make segmentation and visual analytics accessible through a web application.', 'Clustering techniques paired with visual analytics and a Flask interface.', ['Python', 'Flask', 'Machine Learning'], ['Customer data', 'Clustering', 'Visual analytics', 'Flask application'], 'The brief confirms Flask, clustering techniques and visual analytics; additional technologies are intentionally not assumed.', ['Customer segmentation', 'Clustering', 'Visual analytics', 'Web interface']),
  },
  {
    id: 'book-recommendation', title: 'Book Recommendation CICD', slug: 'book-recommendation',
    description: 'Machine learning-based book recommendation system with an interactive Streamlit interface and CI/CD workflow.',
    longDescription: 'A recommendation system that connects a Streamlit interface with Docker and GitHub Actions workflow concepts.',
    githubUrl: 'https://github.com/sanketravan/Book_Recommendation_CICD', liveUrl: null, image: placeholder('book-recommendation'), screenshots: [], architecture: ['Recommendation model', 'Streamlit interface', 'Docker', 'GitHub Actions'],
    technologies: ['Python', 'Streamlit', 'Docker', 'GitHub Actions', 'Machine Learning'], categories: ['Machine Learning', 'Recommendation Systems', 'Python', 'Cloud / DevOps'], featured: true, order: 4, year: 2024,
    caseStudy: study('A machine learning-based book recommendation system with an interactive interface and CI/CD workflow.', 'Help users discover books through a recommendation workflow.', 'Pair a recommendation model with an accessible Streamlit experience and repeatable delivery.', 'Machine learning recommendation workflow delivered through Streamlit, Docker and GitHub Actions.', ['Python', 'Streamlit', 'Docker', 'GitHub Actions', 'Machine Learning'], ['Recommendation model', 'Streamlit application', 'Docker image', 'GitHub Actions workflow'], 'The project brief identifies the interface and CI/CD technologies without providing deployment metrics.', ['Book recommendations', 'Interactive interface', 'Containerization', 'CI/CD workflow']),
  },
  {
    id: 'streamlit-azure', title: 'Streamlit Website Deployment on Azure Cloud', slug: 'streamlit-azure',
    description: 'A Dockerized Streamlit application with automated CI/CD using GitHub Actions, hosted on Azure for cloud deployment.',
    longDescription: 'A deployment-focused project connecting source control, automation, Docker, Azure VM, NGINX and a Streamlit website.',
    githubUrl: 'REPLACE_WITH_STREAMLIT_AZURE_GITHUB_URL', liveUrl: 'REPLACE_WITH_STREAMLIT_AZURE_LIVE_URL', image: placeholder('streamlit-azure'), screenshots: [], architecture: ['Developer', 'GitHub Repository', 'GitHub Actions', 'Docker Build', 'Azure VM', 'Docker Container', 'NGINX', 'Streamlit Website'],
    technologies: ['Python', 'Streamlit', 'Docker', 'GitHub Actions', 'Azure', 'Machine Learning'], categories: ['Cloud / DevOps', 'Python', 'Machine Learning', 'Deployment'], featured: true, order: 5, year: 2025,
    caseStudy: study('A cloud deployment workflow for a Dockerized Streamlit web application.', 'Create a repeatable path from code changes to a hosted Streamlit application.', 'Use CI/CD and containerization to deploy the application on Azure.', 'GitHub repository to GitHub Actions, Docker build, Azure VM, Docker container, NGINX and Streamlit website.', ['Python', 'Streamlit', 'Docker', 'GitHub Actions', 'Azure', 'Machine Learning'], ['Developer', 'GitHub Repository', 'GitHub Actions', 'Docker Build', 'Azure VM', 'Docker Container', 'NGINX', 'Streamlit Website'], 'The architecture is represented exactly from the provided brief. No public repository or live URL is currently configured.', ['Dockerized deployment', 'CI/CD pipeline', 'Azure hosting', 'NGINX routing']),
  },
  {
    id: 'digitomize', title: 'Digitomize — Competitive Programming & Portfolio Platform', slug: 'digitomize',
    description: 'A centralized platform for coding profiles, contest schedules, achievements and performance analytics through a responsive interface.',
    longDescription: 'A full-stack platform for bringing competitive programming activity and portfolio management into one place.',
    githubUrl: 'REPLACE_WITH_DIGITOMIZE_GITHUB_URL', liveUrl: null, image: placeholder('digitomize'), screenshots: [], architecture: ['React.js client', 'Node.js / Express.js APIs', 'MongoDB', 'Responsive interface'],
    technologies: ['Node.js', 'React.js', 'Express.js', 'MongoDB', 'REST APIs', 'JavaScript'], categories: ['Full Stack', 'Web Development', 'React', 'Node.js', 'MongoDB'], featured: true, order: 6, year: 2025,
    caseStudy: study('A centralized competitive programming and portfolio management platform.', 'Keep coding profiles, contest schedules, achievements and performance analytics together.', 'Build a responsive full-stack interface for portfolio and competitive programming workflows.', 'React.js frontend backed by Node.js, Express.js, REST APIs and MongoDB.', ['Node.js', 'React.js', 'Express.js', 'MongoDB', 'REST APIs', 'JavaScript'], ['React.js client', 'Express.js REST APIs', 'MongoDB persistence'], 'The brief supplies the product scope and stack. The repository URL is intentionally left configurable.', ['Coding profiles', 'Contest schedules', 'Achievements', 'Performance analytics']),
  },
  {
    id: 'text-to-image', title: 'Text To Image Generator', slug: 'text-to-image',
    description: 'AI-powered text-to-image generator built using Python, Stable Diffusion and Realistic Vision v6.0.',
    longDescription: 'A generative AI application that turns text prompts into images using the named model components.',
    githubUrl: 'https://github.com/sanketravan/Text_To_Image_Generator', liveUrl: null, image: placeholder('text-to-image'), screenshots: [], architecture: ['Text prompt', 'Stable Diffusion', 'Realistic Vision v6.0', 'Generated image'],
    technologies: ['Python', 'Stable Diffusion', 'Realistic Vision v6.0'], categories: ['Generative AI', 'Artificial Intelligence', 'Python', 'Machine Learning'], featured: false, order: 7, year: 2025,
    caseStudy: study('An AI-powered text-to-image generator using Stable Diffusion and Realistic Vision v6.0.', 'Translate a natural-language prompt into a generated image.', 'Provide a Python workflow for text-to-image generation.', 'Text prompt processed through the named generative model components.', ['Python', 'Stable Diffusion', 'Realistic Vision v6.0'], ['Text prompt', 'Stable Diffusion', 'Realistic Vision v6.0', 'Generated image'], 'Only technologies explicitly listed in the brief are shown.', ['Prompt-based image generation', 'Generative AI workflow']),
  },
  {
    id: 'image-classification', title: 'Image Classification Using Python', slug: 'image-classification',
    description: 'Python-based image classification application using a pre-trained ResNet-101 deep learning model.',
    longDescription: 'A Streamlit image classification application using PyTorch and a pre-trained ResNet-101 model.',
    githubUrl: 'https://github.com/sanketravan/Image-Classification-Using-Python', liveUrl: null, image: placeholder('image-classification'), screenshots: [], architecture: ['Input image', 'ResNet-101', 'Classification output', 'Streamlit interface'],
    technologies: ['Python', 'PyTorch', 'Streamlit', 'ResNet-101'], categories: ['Deep Learning', 'Computer Vision', 'Python', 'AI'], featured: false, order: 8, year: 2024,
    caseStudy: study('A Python image classification application built around a pre-trained ResNet-101 model.', 'Classify an input image with a pre-trained deep learning model.', 'Make image classification accessible through a simple application interface.', 'Input image passed through ResNet-101 with a Streamlit application layer.', ['Python', 'PyTorch', 'Streamlit', 'ResNet-101'], ['Input image', 'Pre-trained ResNet-101', 'Classification output', 'Streamlit interface'], 'The project brief does not provide evaluation metrics or dataset details.', ['Image input', 'Pre-trained model inference', 'Interactive interface']),
  },
  {
    id: 'image-colorization', title: 'AI Black & White Image Colorization', slug: 'image-colorization',
    description: "AI-powered application that colorizes black and white images using OpenCV's Deep Neural Network and a pre-trained Caffe model.",
    longDescription: 'A computer vision application that applies a pre-trained Caffe model through OpenCV DNN.',
    githubUrl: 'https://github.com/sanketravan/Ai-Black-and-white-image-colorization-', liveUrl: null, image: placeholder('image-colorization'), screenshots: [], architecture: ['Black & white image', 'OpenCV DNN', 'Pre-trained Caffe model', 'Colorized image'],
    technologies: ['Python', 'OpenCV', 'Deep Neural Network', 'Caffe', 'Streamlit'], categories: ['Artificial Intelligence', 'Computer Vision', 'Deep Learning', 'Python'], featured: false, order: 9, year: 2024,
    caseStudy: study('An AI-powered image colorization application using OpenCV DNN and a pre-trained Caffe model.', 'Add color to black and white image inputs.', 'Create an accessible colorization workflow in Python.', 'OpenCV Deep Neural Network processing with a pre-trained Caffe model and Streamlit interface.', ['Python', 'OpenCV', 'Deep Neural Network', 'Caffe', 'Streamlit'], ['Black & white image', 'OpenCV DNN', 'Pre-trained Caffe model', 'Colorized image'], 'The brief names the model approach and application layer without unsupported details.', ['Image upload', 'DNN-based colorization', 'Streamlit interface']),
  },
];