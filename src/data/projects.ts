import { ProjectIdea } from '@/types';

export const PROJECT_IDEAS: Record<string, ProjectIdea[]> = {
  "data_scientist": [
    {
      "id": "proj_x4l1o0u",
      "title": "Product analytics dashboard",
      "summary": "Use a public dataset to build a small analytics dashboard with key metrics, trends, and simple experiment-style comparisons.",
      "difficulty": "Intermediate",
      "skills": [
        "Python",
        "pandas",
        "SQL (or pandas queries)",
        "data visualization"
      ]
    },
    {
      "id": "proj_obypppz",
      "title": "Churn prediction mini-project",
      "summary": "Train a simple classifier to predict which users are likely to churn, then explain your findings to a non‑technical stakeholder.",
      "difficulty": "Intermediate",
      "skills": [
        "classification",
        "feature engineering",
        "model evaluation"
      ]
    }
  ],
  "machine_learning_engineer": [
    {
      "id": "proj_bkktxvq",
      "title": "Recommendation microservice",
      "summary": "Build a tiny recommendation engine (e.g., movies or books) and expose it via a simple API that returns ranked items for a user.",
      "difficulty": "Advanced",
      "skills": [
        "Python",
        "NumPy/pandas",
        "ML model",
        "API design"
      ]
    },
    {
      "id": "proj_hka0x7a",
      "title": "Model monitoring sandbox",
      "summary": "Simulate data drift by feeding a model changing data and logging metrics over time. Visualize when performance degrades.",
      "difficulty": "Advanced",
      "skills": [
        "ML evaluation",
        "metrics",
        "basic monitoring"
      ]
    }
  ],
  "frontend_engineer": [
    {
      "id": "proj_rc6reep",
      "title": "Component library mini‑design system",
      "summary": "Create a small reusable component library (buttons, inputs, cards, layout primitives) and use it in a sample app.",
      "difficulty": "Intermediate",
      "skills": [
        "HTML",
        "CSS",
        "React (or similar)",
        "design systems"
      ]
    },
    {
      "id": "proj_glx3jw0",
      "title": "Accessible dashboard",
      "summary": "Build a dashboard focused on keyboard navigation and screen‑reader support, with attention to performance and responsiveness.",
      "difficulty": "Intermediate",
      "skills": [
        "accessibility",
        "performance",
        "responsive design"
      ]
    }
  ],
  "ios_engineer": [
    {
      "id": "proj_n9yywf5",
      "title": "Habits tracker in SwiftUI",
      "summary": "Build a small SwiftUI app to track daily habits with local persistence, simple charts, and notifications.",
      "difficulty": "Intermediate",
      "skills": [
        "Swift",
        "SwiftUI",
        "local storage",
        "notifications"
      ]
    },
    {
      "id": "proj_6cp5hsn",
      "title": "Offline notes app",
      "summary": "Create a note‑taking app with offline‑first behavior, search, and a clean MVVM architecture.",
      "difficulty": "Intermediate",
      "skills": [
        "SwiftUI",
        "MVVM",
        "persistence"
      ]
    }
  ],
  "computer_engineering": [
    {
      "id": "proj_bom0zpm",
      "title": "Custom CPU simulator",
      "summary": "Build a simple CPU instruction set simulator in C/C++ that executes basic assembly instructions — helps visualize computer architecture.",
      "difficulty": "Advanced",
      "skills": [
        "C/C++",
        "computer architecture",
        "assembly"
      ]
    },
    {
      "id": "proj_198s86k",
      "title": "IoT home monitor",
      "summary": "Use an ESP32 microcontroller to monitor temperature, humidity, and motion, displaying data on a web dashboard.",
      "difficulty": "Intermediate",
      "skills": [
        "embedded C",
        "IoT",
        "networking",
        "web basics"
      ]
    }
  ],
  "information_technology": [
    {
      "id": "proj_8l3rb20",
      "title": "Full-stack task management app",
      "summary": "Build a complete web app with user authentication, CRUD operations, and deployment to a cloud platform.",
      "difficulty": "Intermediate",
      "skills": [
        "JavaScript",
        "Node.js",
        "SQL",
        "cloud deployment"
      ]
    },
    {
      "id": "proj_edjps2e",
      "title": "Infrastructure monitoring dashboard",
      "summary": "Set up a monitoring system using Prometheus and Grafana to track server health metrics with alerts.",
      "difficulty": "Intermediate",
      "skills": [
        "DevOps",
        "Docker",
        "monitoring",
        "Linux"
      ]
    }
  ],
  "ai_ml_engineering": [
    {
      "id": "proj_awp6myk",
      "title": "Text sentiment analyzer",
      "summary": "Build an NLP pipeline that classifies customer reviews as positive, negative, or neutral using transformers.",
      "difficulty": "Advanced",
      "skills": [
        "Python",
        "NLP",
        "PyTorch/TensorFlow",
        "Hugging Face"
      ]
    },
    {
      "id": "proj_5o9adf5",
      "title": "Image classification with transfer learning",
      "summary": "Fine-tune a pre-trained model (ResNet/EfficientNet) on a custom dataset and deploy with a simple web interface.",
      "difficulty": "Intermediate",
      "skills": [
        "Python",
        "computer vision",
        "transfer learning",
        "Flask"
      ]
    }
  ],
  "data_science_engineering": [
    {
      "id": "proj_nccoptf",
      "title": "E-commerce customer segmentation",
      "summary": "Analyze purchase data to identify customer segments using clustering, then build a dashboard to visualize insights.",
      "difficulty": "Intermediate",
      "skills": [
        "Python",
        "pandas",
        "clustering",
        "Tableau/PowerBI"
      ]
    },
    {
      "id": "proj_7kpvdul",
      "title": "A/B test analysis framework",
      "summary": "Build a reusable Python framework for analyzing A/B tests with statistical significance testing and visualization.",
      "difficulty": "Intermediate",
      "skills": [
        "statistics",
        "Python",
        "experiment design",
        "visualization"
      ]
    }
  ],
  "cybersecurity": [
    {
      "id": "proj_1wuik5h",
      "title": "Vulnerability scanner",
      "summary": "Build a Python-based network scanner that identifies open ports, running services, and known vulnerabilities.",
      "difficulty": "Advanced",
      "skills": [
        "Python",
        "networking",
        "security",
        "Nmap"
      ]
    },
    {
      "id": "proj_7izebbt",
      "title": "Security audit lab",
      "summary": "Set up a virtual penetration testing lab with vulnerable VMs and document your findings as a security report.",
      "difficulty": "Intermediate",
      "skills": [
        "Kali Linux",
        "Metasploit",
        "networking",
        "documentation"
      ]
    }
  ],
  "cloud_computing": [
    {
      "id": "proj_t55ps0m",
      "title": "Serverless API with auto-scaling",
      "summary": "Build a REST API using AWS Lambda/API Gateway with DynamoDB, including CI/CD pipeline and monitoring.",
      "difficulty": "Intermediate",
      "skills": [
        "AWS",
        "serverless",
        "CI/CD",
        "Terraform"
      ]
    },
    {
      "id": "proj_m74pzrj",
      "title": "Kubernetes microservices deployment",
      "summary": "Containerize a multi-service app and deploy it on Kubernetes with service discovery, load balancing, and monitoring.",
      "difficulty": "Advanced",
      "skills": [
        "Docker",
        "Kubernetes",
        "microservices",
        "Helm"
      ]
    }
  ],
  "mechanical_engineering": [
    {
      "id": "proj_jyxqgog",
      "title": "3D printed robotic arm",
      "summary": "Design a 4-DOF robotic arm in SolidWorks, 3D print it, and control it with Arduino servos and a joystick.",
      "difficulty": "Intermediate",
      "skills": [
        "SolidWorks",
        "3D printing",
        "Arduino",
        "mechanical design"
      ]
    },
    {
      "id": "proj_qpftp6p",
      "title": "Heat exchanger FEA analysis",
      "summary": "Model a shell-and-tube heat exchanger in SolidWorks and perform thermal-structural analysis in ANSYS.",
      "difficulty": "Intermediate",
      "skills": [
        "ANSYS",
        "SolidWorks",
        "heat transfer",
        "FEA"
      ]
    }
  ],
  "civil_engineering": [
    {
      "id": "proj_zd1y0ko",
      "title": "Residential building structural design",
      "summary": "Design a 3-story residential building in STAAD Pro — foundations, columns, beams, and slab — with a detailed design report.",
      "difficulty": "Intermediate",
      "skills": [
        "STAAD Pro",
        "RCC design",
        "AutoCAD",
        "structural analysis"
      ]
    },
    {
      "id": "proj_2pgmj2m",
      "title": "Highway alignment project",
      "summary": "Design a highway segment in AutoCAD Civil 3D with horizontal and vertical alignment, cross-sections, and estimation.",
      "difficulty": "Intermediate",
      "skills": [
        "AutoCAD Civil 3D",
        "survey data",
        "transportation design"
      ]
    }
  ],
  "electrical_engineering": [
    {
      "id": "proj_40yovzk",
      "title": "Solar-powered battery charging system",
      "summary": "Design and simulate a solar panel charging system with MPPT controller using MATLAB/Simulink.",
      "difficulty": "Intermediate",
      "skills": [
        "MATLAB",
        "power electronics",
        "renewable energy",
        "simulation"
      ]
    },
    {
      "id": "proj_8s5ard0",
      "title": "Home automation with PLC",
      "summary": "Program a PLC to control home lighting, fans, and security systems with ladder logic and HMI display.",
      "difficulty": "Intermediate",
      "skills": [
        "PLC programming",
        "ladder logic",
        "HMI",
        "automation"
      ]
    }
  ],
  "ece_engineering": [
    {
      "id": "proj_jfdbtkf",
      "title": "FPGA-based traffic light controller",
      "summary": "Design a traffic signal controller in Verilog, simulate it in ModelSim, and implement on an FPGA board.",
      "difficulty": "Intermediate",
      "skills": [
        "Verilog",
        "FPGA",
        "digital design",
        "ModelSim"
      ]
    },
    {
      "id": "proj_29cdfi8",
      "title": "Smart agriculture IoT system",
      "summary": "Build an ESP32-based system to monitor soil moisture, temperature, and automate irrigation with a mobile dashboard.",
      "difficulty": "Intermediate",
      "skills": [
        "ESP32",
        "IoT",
        "sensors",
        "web development"
      ]
    }
  ],
  "chemical_engineering": [
    {
      "id": "proj_23v3epb",
      "title": "Distillation column simulation",
      "summary": "Model a binary distillation column in Aspen Plus, optimize operating parameters, and analyze energy consumption.",
      "difficulty": "Intermediate",
      "skills": [
        "Aspen Plus",
        "process simulation",
        "thermodynamics"
      ]
    },
    {
      "id": "proj_fj09ekh",
      "title": "Water treatment plant design",
      "summary": "Design a small-scale water treatment process with sedimentation, filtration, and disinfection — calculate sizing and costs.",
      "difficulty": "Intermediate",
      "skills": [
        "process design",
        "environmental",
        "mass balance",
        "Excel"
      ]
    }
  ],
  "aerospace_engineering": [
    {
      "id": "proj_givgcyy",
      "title": "RC aircraft design and flight",
      "summary": "Design an airfoil and wing in XFLR5, build a remote-controlled aircraft from balsa/foam, and test fly it.",
      "difficulty": "Advanced",
      "skills": [
        "aerodynamics",
        "XFLR5",
        "fabrication",
        "flight testing"
      ]
    },
    {
      "id": "proj_ixdiibe",
      "title": "Rocket trajectory simulation",
      "summary": "Simulate a model rocket's trajectory using MATLAB, accounting for drag, thrust curves, and atmospheric conditions.",
      "difficulty": "Intermediate",
      "skills": [
        "MATLAB",
        "propulsion",
        "flight mechanics",
        "physics"
      ]
    }
  ],
  "biomedical_engineering": [
    {
      "id": "proj_msrpt0r",
      "title": "Wearable heart rate monitor",
      "summary": "Build an Arduino-based pulse oximeter that measures heart rate and SpO2, displaying real-time data on an OLED screen.",
      "difficulty": "Intermediate",
      "skills": [
        "Arduino",
        "sensors",
        "signal processing",
        "biomedical"
      ]
    },
    {
      "id": "proj_f2ozbzw",
      "title": "ECG signal analysis tool",
      "summary": "Build a MATLAB/Python tool to analyze ECG signals — detect R-peaks, calculate heart rate, and identify abnormalities.",
      "difficulty": "Intermediate",
      "skills": [
        "MATLAB/Python",
        "signal processing",
        "biomedical",
        "data analysis"
      ]
    }
  ],
  "robotics_engineering": [
    {
      "id": "proj_pincifc",
      "title": "Autonomous maze-solving robot",
      "summary": "Build a robot that navigates a maze using ultrasonic sensors and a wall-following algorithm on Arduino.",
      "difficulty": "Intermediate",
      "skills": [
        "Arduino",
        "sensors",
        "algorithms",
        "motor control"
      ]
    },
    {
      "id": "proj_xezrhna",
      "title": "ROS-based mapping robot",
      "summary": "Build a Raspberry Pi robot with LiDAR that creates a map of its environment using ROS and SLAM.",
      "difficulty": "Advanced",
      "skills": [
        "ROS",
        "SLAM",
        "Raspberry Pi",
        "LiDAR",
        "Python"
      ]
    }
  ],
  "automobile_engineering": [
    {
      "id": "proj_u2uf4vr",
      "title": "Go-Kart chassis design",
      "summary": "Design a go-kart frame in CATIA/SolidWorks with roll cage, perform FEA for crash safety, and prepare a fabrication plan.",
      "difficulty": "Intermediate",
      "skills": [
        "CATIA",
        "FEA",
        "vehicle design",
        "manufacturing"
      ]
    },
    {
      "id": "proj_kv2r7cv",
      "title": "EV battery thermal management simulation",
      "summary": "Simulate thermal behavior of a lithium-ion battery pack under different driving conditions using ANSYS Fluent.",
      "difficulty": "Advanced",
      "skills": [
        "ANSYS",
        "thermal analysis",
        "EV systems",
        "battery tech"
      ]
    }
  ],
  "mechatronics_engineering": [
    {
      "id": "proj_9z4ac91",
      "title": "Automated sorting system",
      "summary": "Build a conveyor-based color sorting system using Arduino, color sensor, and servo actuators — simulates factory automation.",
      "difficulty": "Intermediate",
      "skills": [
        "Arduino",
        "sensors",
        "actuators",
        "automation"
      ]
    },
    {
      "id": "proj_5hncat3",
      "title": "PLC-controlled packaging machine",
      "summary": "Program a Siemens PLC to control a packaging process — counting, filling, sealing — with HMI visualization.",
      "difficulty": "Advanced",
      "skills": [
        "PLC",
        "Siemens TIA Portal",
        "HMI",
        "industrial automation"
      ]
    }
  ],
  "environmental_engineering": [
    {
      "id": "proj_l8ihi3b",
      "title": "Air quality monitoring station",
      "summary": "Build an IoT-based air quality monitor using gas sensors that tracks PM2.5, CO, and NO2 levels with a web dashboard.",
      "difficulty": "Intermediate",
      "skills": [
        "IoT",
        "sensors",
        "data visualization",
        "environmental"
      ]
    },
    {
      "id": "proj_6iz9q8h",
      "title": "GIS-based flood risk mapping",
      "summary": "Use ArcGIS or QGIS to create a flood risk map of a local area using elevation data, rainfall data, and land use analysis.",
      "difficulty": "Intermediate",
      "skills": [
        "GIS",
        "remote sensing",
        "hydrology",
        "spatial analysis"
      ]
    }
  ],
  "petroleum_engineering": [
    {
      "id": "proj_9a48s7t",
      "title": "Reservoir simulation model",
      "summary": "Build a 2D reservoir simulation in MATLAB using Darcy's law to model oil flow and predict production rates.",
      "difficulty": "Advanced",
      "skills": [
        "MATLAB",
        "reservoir engineering",
        "numerical methods",
        "fluid mechanics"
      ]
    },
    {
      "id": "proj_9xpa3g2",
      "title": "Drilling fluid optimization study",
      "summary": "Analyze drilling mud properties at different conditions and recommend optimal formulation for a specific well type.",
      "difficulty": "Intermediate",
      "skills": [
        "petroleum engineering",
        "materials science",
        "data analysis"
      ]
    }
  ],
  "marine_engineering": [
    {
      "id": "proj_97x68fp",
      "title": "Ship stability calculator",
      "summary": "Build a Python/MATLAB tool to calculate ship stability parameters (GM, GZ curve) for different loading conditions.",
      "difficulty": "Intermediate",
      "skills": [
        "MATLAB/Python",
        "naval architecture",
        "hydrostatics"
      ]
    },
    {
      "id": "proj_sv94nxd",
      "title": "Marine diesel engine maintenance tracker",
      "summary": "Build a simple app or spreadsheet system to track maintenance schedules for marine machinery.",
      "difficulty": "Beginner",
      "skills": [
        "database",
        "marine systems",
        "maintenance planning"
      ]
    }
  ],
  "industrial_engineering": [
    {
      "id": "proj_7xlmt8k",
      "title": "Factory layout optimization",
      "summary": "Use FlexSim or Arena to simulate a manufacturing floor, optimize machine placement, and reduce cycle time.",
      "difficulty": "Intermediate",
      "skills": [
        "simulation",
        "layout design",
        "optimization",
        "manufacturing"
      ]
    },
    {
      "id": "proj_8j1j64o",
      "title": "Supply chain dashboard",
      "summary": "Build a Power BI/Tableau dashboard tracking inventory, lead times, and supplier performance for a sample supply chain.",
      "difficulty": "Intermediate",
      "skills": [
        "data analytics",
        "supply chain",
        "Tableau/Power BI",
        "Excel"
      ]
    }
  ]
};
