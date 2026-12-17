export const personalInfo = {
  name: 'Shahul Hussain',
  firstName: 'SHAHUL',
  brand: 'SHAHUL.AI',
  roleTitle: 'Aspiring AI/ML Engineer | Generative AI Developer',
  statusText: 'OPEN TO AI/ML ROLES',
  portfolioLabel: '01 / PORTFOLIO — 2026',
  portfolioLabelMobile: '01 / PORTFOLIO',
  email: 'urs.shahulsk@gmail.com',
  location: 'Proddatur, Andhra Pradesh, India',
  linkedin: 'https://www.linkedin.com/in/brcew/',
  github: 'https://github.com/brcew',
  resumePath: '/assets/resume.pdf',
  education: {
    degree: 'B.Tech in Computer Science & Engineering (AI Specialization)',
    shortLabel: 'B.TECH CSE (AI) · CBIT PRODDATUR · 2028',
    college: 'Chaitanya Bharathi Institute of Technology, Proddatur',
    collegeShort: 'CBIT Proddatur',
    graduation: '2028',
    cgpa: '8.16',
  },
  hero: {
    headline: 'Building intelligent systems through AI, Machine Learning and Generative AI.',
    subheadlineDesktop: 'AI/ML Developer · Generative AI Enthusiast · Python Developer',
    subheadlineMobile: 'AI/ML · Generative AI · Python',
  },
  about: {
    heading: 'Curious about intelligence. Driven to build.',
    bioPrimary:
      "I'm Shahul Hussain, a Computer Science and Engineering (AI Specialization) student focused on turning machine learning theory into practical, working software. From predictive models and anomaly detection pipelines to FastAPI backends and Streamlit interfaces, I enjoy building end-to-end intelligent systems.",
    bioSecondary:
      'Right now, my curiosity centers on Generative AI, Retrieval-Augmented Generation (RAG), and agentic AI workflows—exploring how modern language models can reason, retrieve context, and automate real-world engineering tasks.',
    bioMobile:
      "I'm Shahul Hussain, a Computer Science and Engineering (AI Specialization) student focused on turning machine learning theory into practical, working software—from predictive models and anomaly detection pipelines to FastAPI backends and Streamlit interfaces.",
    focusAreas: [
      'Practical AI Applications',
      'Intelligent Systems',
      'Agentic AI Solutions',
    ],
  },
  projectsSection: {
    heading: "Things I've built.",
    subtitle:
      'Applied machine learning, anomaly detection, and containerized model serving.',
  },
  projects: [
    {
      id: 'k8s-pod-failure',
      title: 'Kubernetes Pod Failure Prediction',
      descriptionDesktop:
        'Machine learning-based pod failure prediction system featuring a FastAPI prediction endpoint, an interactive Streamlit monitoring dashboard, and Docker-based deployment.',
      descriptionMobile:
        'ML-based pod failure prediction with a FastAPI prediction endpoint, Streamlit monitoring dashboard, and Docker-based deployment.',
      image: '/assets/k8s-pod-failure.jpg',
      imageAlt: 'Kubernetes Pod Failure Prediction visualization',
      tagsDesktop: ['Python', 'Scikit-learn', 'FastAPI', 'Streamlit', 'Docker'],
      tagsMobile: ['Python', 'FastAPI', 'Docker'],
      hoverBorderClass: 'md:hover:border-primary',
      githubUrl: 'https://github.com/brcew',
      demoUrl: 'https://pod-failure-prediction-1.onrender.com/',
    },
    {
      id: 'ai-intrusion-response',
      title: 'AI Intrusion Response System',
      descriptionDesktop:
        'Log monitoring and anomaly detection paired with automated intrusion-response simulation, firewall simulation, and API-based status monitoring.',
      descriptionMobile:
        'Log monitoring and anomaly detection paired with automated intrusion-response simulation, firewall simulation, and API-based status monitoring.',
      image: '/assets/ai-intrusion-response.jpg',
      imageAlt: 'AI Intrusion Response System visualization',
      tagsDesktop: ['Python', 'Scikit-learn', 'FastAPI', 'Pandas', 'NumPy'],
      tagsMobile: ['Python', 'Scikit-learn', 'FastAPI'],
      hoverBorderClass: 'md:hover:border-secondary',
      githubUrl: 'https://github.com/brcew',
      demoUrl: 'https://huggingface.co/spaces/brcew/AI-Intrusion-Response-System',
    },
    {
      id: 'fake-news-detection',
      title: 'Fake News Detection',
      descriptionDesktop:
        'Machine learning-based fake news classification using NLP vectorization and supervised learning to distinguish reliable reporting from misinformation.',
      descriptionMobile:
        'Machine learning-based fake news classification using NLP vectorization and supervised learning.',
      image: '/assets/fake-news-detection.jpg',
      imageAlt: 'Fake News Detection visualization',
      tagsDesktop: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
      tagsMobile: ['Python', 'Scikit-learn', 'Pandas'],
      hoverBorderClass: 'md:hover:border-secondary',
      githubUrl: 'https://github.com/brcew',
      demoUrl: null,
    },
    {
      id: 'student-marks-predictor',
      title: 'Student Marks Predictor',
      descriptionDesktop:
        'Predictive machine learning application modeling academic performance indicators and delivering real-time score predictions through an interactive UI.',
      descriptionMobile:
        'Predictive machine learning application estimating student academic scores through a clean interactive UI.',
      image: '/assets/student-marks-predictor.png',
      imageAlt: 'Student Marks Predictor visualization',
      tagsDesktop: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
      tagsMobile: ['Python', 'Scikit-learn', 'Streamlit'],
      hoverBorderClass: 'md:hover:border-primary',
      githubUrl: 'https://github.com/brcew',
      demoUrl: null,
    },
  ],
  techStack: [
    {
      title: 'Programming',
      titleMobile: 'Programming',
      icon: 'terminal',
      iconColorClass: 'text-primary',
      items: ['Python', 'SQL'],
      spanTwoOnDesktop: false,
    },
    {
      title: 'Machine Learning',
      titleMobile: 'Machine Learning',
      icon: 'query_stats',
      iconColorClass: 'text-secondary',
      items: ['Scikit-learn', 'Pandas', 'NumPy'],
      spanTwoOnDesktop: false,
    },
    {
      title: 'Generative AI',
      titleMobile: 'Generative AI',
      icon: 'auto_awesome',
      iconColorClass: 'text-primary',
      items: ['Machine Learning', 'LLM fundamentals', 'RAG', 'AI Agents', 'Hugging Face'],
      spanTwoOnDesktop: false,
    },
    {
      title: 'Backend Development',
      titleMobile: 'Backend Development',
      icon: 'api',
      iconColorClass: 'text-secondary',
      items: ['FastAPI', 'Streamlit'],
      spanTwoOnDesktop: false,
    },
    {
      title: 'Tools and Deployment',
      titleMobile: 'Tools & Deployment',
      icon: 'deployed_code',
      iconColorClass: 'text-tertiary',
      items: ['Git', 'GitHub', 'Docker'],
      spanTwoOnDesktop: true,
    },
  ],
  journey: [
    {
      title: 'B.Tech CSE (AI)',
      descriptionDesktop:
        'Building core computer science and artificial intelligence foundations at CBIT Proddatur.',
      descriptionMobile: 'Building CS and AI foundations at CBIT Proddatur.',
    },
    {
      title: 'Machine learning projects',
      descriptionDesktop:
        'Developing classification, regression, and anomaly detection systems using Python, Scikit-learn, Pandas, and NumPy.',
      descriptionMobile:
        'Predictive modeling, classification, and anomaly detection with Python and Scikit-learn.',
    },
    {
      title: 'Backend and deployment experience',
      descriptionDesktop:
        'Shipping ML models via FastAPI endpoints, Streamlit monitoring dashboards, and Docker containers.',
      descriptionMobile:
        'Serving models via FastAPI, Streamlit dashboards, and Docker containers.',
    },
    {
      title: 'Exploration of Generative AI and AI Agents',
      descriptionDesktop:
        'Experimenting with LLM fundamentals, Retrieval-Augmented Generation (RAG), Hugging Face, and agentic AI workflows.',
      descriptionMobile:
        'Studying LLM fundamentals, RAG pipelines, Hugging Face, and agentic workflows.',
    },
    {
      title: 'Continuous learning and experimentation',
      descriptionDesktop:
        'Iterating on practical AI engineering workflows and maintaining clean repositories with Git and GitHub.',
      descriptionMobile:
        'Iterating on practical AI engineering and shipping clean code.',
    },
  ],
  exploring: [
    {
      title: 'Agentic AI',
      description:
        'Multi-step reasoning loops, structured tool calling, and reliable autonomous task execution.',
      colorClass: 'text-primary',
      icon: 'smart_toy',
      spanTwoOnDesktop: false,
    },
    {
      title: 'LLM applications',
      description:
        'Grounded interfaces, prompt evaluation, and fast inference backends.',
      colorClass: 'text-secondary',
      icon: 'psychology',
      spanTwoOnDesktop: false,
    },
    {
      title: 'Retrieval-Augmented Generation',
      description:
        'Semantic retrieval and context grounding for accurate domain Q&A.',
      colorClass: 'text-secondary',
      icon: 'hub',
      spanTwoOnDesktop: false,
    },
    {
      title: 'AI automation',
      description:
        'Connecting anomaly detection, log triage, and API triggers into automated pipelines.',
      colorClass: 'text-primary',
      icon: 'bolt',
      spanTwoOnDesktop: false,
    },
    {
      title: 'Practical AI engineering',
      description:
        'Bridging ML modeling and production software with FastAPI, Docker, and observable interfaces.',
      colorClass: 'text-tertiary',
      icon: 'engineering',
      spanTwoOnDesktop: true,
    },
  ],
};
