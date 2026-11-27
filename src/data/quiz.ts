import { QuizQuestion } from '@/types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "q1",
    "prompt": "What kind of work excites you most?",
    "options": [
      {
        "id": "a",
        "title": "Building intelligent systems and models",
        "scores": {
          "machine_learning_engineer": 3,
          "data_scientist": 2
        }
      },
      {
        "id": "b",
        "title": "Creating beautiful user interfaces",
        "scores": {
          "frontend_engineer": 3,
          "ios_engineer": 2
        }
      },
      {
        "id": "c",
        "title": "Analyzing data to drive decisions",
        "scores": {
          "data_scientist": 3,
          "machine_learning_engineer": 1
        }
      },
      {
        "id": "d",
        "title": "Crafting native mobile experiences",
        "scores": {
          "ios_engineer": 3,
          "frontend_engineer": 1
        }
      }
    ]
  },
  {
    "id": "q2",
    "prompt": "Which skill do you want to grow next?",
    "options": [
      {
        "id": "a",
        "title": "Statistics & ML fundamentals",
        "scores": {
          "data_scientist": 2,
          "machine_learning_engineer": 2
        }
      },
      {
        "id": "b",
        "title": "App architecture & polish",
        "scores": {
          "ios_engineer": 3
        }
      },
      {
        "id": "c",
        "title": "Web performance & accessibility",
        "scores": {
          "frontend_engineer": 3
        }
      },
      {
        "id": "d",
        "title": "Deploying models in production",
        "scores": {
          "machine_learning_engineer": 3
        }
      }
    ]
  },
  {
    "id": "q3",
    "prompt": "Pick the project you’d enjoy most:",
    "options": [
      {
        "id": "a",
        "title": "Recommendation system prototype",
        "scores": {
          "machine_learning_engineer": 3,
          "data_scientist": 1
        }
      },
      {
        "id": "b",
        "title": "Analytics dashboard with insights",
        "scores": {
          "data_scientist": 3,
          "frontend_engineer": 1
        }
      },
      {
        "id": "c",
        "title": "SwiftUI habit tracker app",
        "scores": {
          "ios_engineer": 3
        }
      },
      {
        "id": "d",
        "title": "Design system + component library",
        "scores": {
          "frontend_engineer": 3
        }
      }
    ]
  },
  {
    "id": "q4",
    "prompt": "What describes you best right now?",
    "options": [
      {
        "id": "a",
        "title": "I love mathy concepts and experiments",
        "scores": {
          "data_scientist": 2,
          "machine_learning_engineer": 2
        }
      },
      {
        "id": "b",
        "title": "I care about pixel-perfect UI and UX",
        "scores": {
          "frontend_engineer": 2,
          "ios_engineer": 2
        }
      },
      {
        "id": "c",
        "title": "I want to ship features users touch daily",
        "scores": {
          "frontend_engineer": 2,
          "ios_engineer": 2
        }
      },
      {
        "id": "d",
        "title": "I want to build systems that learn and improve",
        "scores": {
          "machine_learning_engineer": 3,
          "data_scientist": 1
        }
      }
    ]
  },
  {
    "id": "q5",
    "prompt": "Which environment would you love to work in?",
    "options": [
      {
        "id": "a",
        "title": "A laboratory with circuits, chips, and oscilloscopes",
        "scores": {
          "computer_engineering": 3,
          "ece_engineering": 3,
          "electrical_engineering": 1
        }
      },
      {
        "id": "b",
        "title": "A construction site or structural design office",
        "scores": {
          "civil_engineering": 3,
          "environmental_engineering": 2
        }
      },
      {
        "id": "c",
        "title": "A factory floor with machines, robots, and automation",
        "scores": {
          "mechanical_engineering": 3,
          "mechatronics_engineering": 2,
          "industrial_engineering": 1
        }
      },
      {
        "id": "d",
        "title": "A tech company office with servers and cloud dashboards",
        "scores": {
          "information_technology": 3,
          "cloud_computing": 2,
          "cybersecurity": 1
        }
      }
    ]
  },
  {
    "id": "q6",
    "prompt": "What type of problem fascinates you most?",
    "options": [
      {
        "id": "a",
        "title": "How to make machines think and learn on their own",
        "scores": {
          "ai_ml_engineering": 3,
          "robotics_engineering": 2,
          "data_science_engineering": 1
        }
      },
      {
        "id": "b",
        "title": "How to protect systems and data from hackers",
        "scores": {
          "cybersecurity": 3,
          "information_technology": 1,
          "cloud_computing": 1
        }
      },
      {
        "id": "c",
        "title": "How aircraft fly and rockets reach space",
        "scores": {
          "aerospace_engineering": 3,
          "mechanical_engineering": 1
        }
      },
      {
        "id": "d",
        "title": "How to heal people using technology and devices",
        "scores": {
          "biomedical_engineering": 3,
          "chemical_engineering": 1
        }
      }
    ]
  },
  {
    "id": "q7",
    "prompt": "Pick the project that excites you the most:",
    "options": [
      {
        "id": "a",
        "title": "Building a self-driving robot from scratch",
        "scores": {
          "robotics_engineering": 3,
          "mechatronics_engineering": 2,
          "computer_engineering": 1
        }
      },
      {
        "id": "b",
        "title": "Designing an electric vehicle powertrain",
        "scores": {
          "automobile_engineering": 3,
          "electrical_engineering": 2,
          "mechanical_engineering": 1
        }
      },
      {
        "id": "c",
        "title": "Creating a cloud-based app that scales to millions",
        "scores": {
          "cloud_computing": 3,
          "information_technology": 2
        }
      },
      {
        "id": "d",
        "title": "Simulating oil extraction from a reservoir",
        "scores": {
          "petroleum_engineering": 3,
          "chemical_engineering": 1
        }
      }
    ]
  },
  {
    "id": "q8",
    "prompt": "Which subject do you enjoy studying the most?",
    "options": [
      {
        "id": "a",
        "title": "Thermodynamics, fluid mechanics, and heat transfer",
        "scores": {
          "mechanical_engineering": 3,
          "chemical_engineering": 2,
          "aerospace_engineering": 1
        }
      },
      {
        "id": "b",
        "title": "Data structures, algorithms, and programming",
        "scores": {
          "computer_engineering": 3,
          "information_technology": 2,
          "cybersecurity": 1
        }
      },
      {
        "id": "c",
        "title": "Environmental science, sustainability, and ecology",
        "scores": {
          "environmental_engineering": 3,
          "civil_engineering": 1,
          "chemical_engineering": 1
        }
      },
      {
        "id": "d",
        "title": "Electronics, signals, and communication systems",
        "scores": {
          "ece_engineering": 3,
          "electrical_engineering": 2,
          "mechatronics_engineering": 1
        }
      }
    ]
  },
  {
    "id": "q9",
    "prompt": "What kind of career appeals to you the most?",
    "options": [
      {
        "id": "a",
        "title": "Working aboard ships, traveling the world",
        "scores": {
          "marine_engineering": 3,
          "petroleum_engineering": 1
        }
      },
      {
        "id": "b",
        "title": "Optimizing factory operations and supply chains",
        "scores": {
          "industrial_engineering": 3,
          "mechatronics_engineering": 1,
          "mechanical_engineering": 1
        }
      },
      {
        "id": "c",
        "title": "Working at ISRO or NASA on space missions",
        "scores": {
          "aerospace_engineering": 3,
          "ece_engineering": 1
        }
      },
      {
        "id": "d",
        "title": "Building AI-powered products in a startup",
        "scores": {
          "ai_ml_engineering": 3,
          "data_science_engineering": 2
        }
      }
    ]
  },
  {
    "id": "q10",
    "prompt": "Which of these tools would you most like to master?",
    "options": [
      {
        "id": "a",
        "title": "SolidWorks, CATIA, and ANSYS for design & simulation",
        "scores": {
          "mechanical_engineering": 3,
          "automobile_engineering": 2,
          "aerospace_engineering": 1
        }
      },
      {
        "id": "b",
        "title": "Docker, Kubernetes, and Terraform for cloud",
        "scores": {
          "cloud_computing": 3,
          "information_technology": 2
        }
      },
      {
        "id": "c",
        "title": "PLC, SCADA, and industrial automation systems",
        "scores": {
          "mechatronics_engineering": 3,
          "electrical_engineering": 2,
          "industrial_engineering": 1
        }
      },
      {
        "id": "d",
        "title": "Python, TensorFlow, and Jupyter for AI/data",
        "scores": {
          "ai_ml_engineering": 3,
          "data_science_engineering": 3
        }
      }
    ]
  }
];
