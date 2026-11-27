export const ROADMAP_STEPS: Record<string, string[]> = {
  "data_scientist": [
    "PHASE 1: Python & Logic (2–3 weeks)\n• Variables, data types, input/output\n• if / elif / else\n• for and while loops, break / continue / pass\n• Lists, tuples, sets, dictionaries\n• Practice pattern programs and number problems for logic building",
    "PHASE 2: Functions & OOP (2–3 weeks)\n• Defining functions, parameters, return values, default args\n• Lambdas for small inline logic\n• Classes & objects, __init__, instance vs class variables\n• Inheritance, polymorphism, encapsulation\n• Mini‑projects: bank system, student manager, simple login system",
    "PHASE 3: Intermediate Python (3–4 weeks)\n• File handling: read / write, CSVs\n• Exception handling: try / except / finally, custom errors\n• Modules & packages, pip, virtual environments\n• Useful libraries: datetime, math, random, os, sys",
    "PHASE 4: DSA in Python (very important for internships)\n• Arrays (lists) and strings\n• Recursion basics\n• Sorting and searching algorithms\n• Stacks, queues, basic linked list, basic trees\n• Hashing via Python dictionaries\n• Practice on LeetCode / GeeksforGeeks / HackerRank (easy → medium)",
    "PHASE 5: Choose your path\n• Web track: HTML, CSS, Django/Flask for small web apps\n• Data/AI track: NumPy, pandas, matplotlib, scikit‑learn, basic ML\n• Whichever you pick, build 2–3 focused projects you can explain clearly in interviews."
  ],
  "machine_learning_engineer": [
    "PHASE 1: ML Foundations (2–3 weeks)\n• Python + NumPy + pandas refresh\n• Train classic models in scikit‑learn\n• Understand overfitting, regularization, evaluation metrics",
    "PHASE 2: Deep Learning (3–4 weeks)\n• Learn PyTorch or TensorFlow basics\n• Build small image or text models\n• Experiment with different architectures and hyperparameters",
    "PHASE 3: Real‑world ML (3–4 weeks)\n• Data cleaning, feature engineering\n• Handling imbalanced data\n• Model monitoring ideas (drift, performance over time)",
    "PHASE 4: End‑to‑end project\n• Take a problem from raw data → trained model → simple API/app\n• Document decisions, trade‑offs, and what you’d improve next",
    "PHASE 5: Interview prep\n• Review common ML questions\n• Practice explaining 2–3 projects clearly, focusing on impact and trade‑offs."
  ],
  "frontend_engineer": [
    "PHASE 1: Web basics (2–3 weeks)\n• Semantic HTML elements\n• Modern CSS (Flexbox, Grid, responsive layouts)\n• Recreate a few simple landing pages",
    "PHASE 2: JavaScript & TypeScript (3 weeks)\n• JS fundamentals (arrays, objects, promises)\n• TypeScript basics: types, interfaces, functions\n• Small components without a framework",
    "PHASE 3: Framework focus (3–4 weeks)\n• Choose React\n• Routing, API calls, local state management\n• Build 1–2 small apps (e.g. dashboard, todo + filters)",
    "PHASE 4: Design systems & polish\n• Create a small component library (buttons, inputs, cards, layout)\n• Add basic accessibility (labels, focus, keyboard navigation)\n• Improve performance (lazy loading, memoization where needed)",
    "PHASE 5: Portfolio & interviews\n• Deploy your best project\n• Add a short write‑up for each: goal, tech, key challenges\n• Practice live‑coding small UI pieces."
  ],
  "ios_engineer": [
    "PHASE 1: Swift foundations (2–3 weeks)\n• Optionals, value vs reference types\n• Protocols, enums, error handling\n• Small console projects to practice syntax",
    "PHASE 2: SwiftUI basics (3 weeks)\n• Views, modifiers, layout system\n• State, bindings, simple navigation\n• Build a 2–3 screen app (lists + detail views)",
    "PHASE 3: Architecture & data (3–4 weeks)\n• MVVM with ObservableObject and @State/@Published\n• Simple persistence with UserDefaults or local files\n• Add offline behavior to one app",
    "PHASE 4: Polish and testing\n• Animations, transitions, and haptics where appropriate\n• Accessibility labels and Dynamic Type testing\n• Unit tests for key pieces of logic",
    "PHASE 5: Showcase app\n• Combine what you've learned into one small but polished app\n• Prepare a walkthrough explaining architecture, choices, and trade‑offs."
  ],
  "computer_engineering": [
    "PHASE 1: Programming & Logic (3–4 weeks)\n• Master C/C++ — pointers, memory management, structs\n• Data structures: arrays, linked lists, stacks, queues, trees\n• Practice on LeetCode/GeeksforGeeks (easy → medium)",
    "PHASE 2: Digital Logic & Architecture (3–4 weeks)\n• Boolean algebra, K-maps, combinational/sequential circuits\n• CPU architecture: registers, ALU, pipeline stages\n• Practice with Logisim or Xilinx tools",
    "PHASE 3: Systems & Networking (3–4 weeks)\n• Operating Systems: processes, threads, memory management, file systems\n• Computer networks: TCP/IP, HTTP, DNS, socket programming\n• Linux command line and shell scripting",
    "PHASE 4: Hardware Description (3 weeks)\n• Verilog or VHDL basics\n• Design and simulate simple circuits on FPGA boards\n• Understand the hardware-software interface",
    "PHASE 5: Projects & Interview Prep\n• Build 2–3 projects (embedded system, networking tool, or hardware design)\n• Prepare for GATE or placement interviews with core subject revision"
  ],
  "information_technology": [
    "PHASE 1: Web Basics (3 weeks)\n• HTML, CSS, JavaScript fundamentals\n• Build responsive web pages\n• Understand HTTP, REST APIs, and browser DevTools",
    "PHASE 2: Backend & Databases (3–4 weeks)\n• Learn Node.js/Express or Django/Flask\n• SQL with MySQL or PostgreSQL\n• Build a CRUD application with API endpoints",
    "PHASE 3: DevOps & Cloud (3–4 weeks)\n• Linux system administration basics\n• Docker containerization\n• Deploy to AWS/Azure/GCP free tier\n• Set up a basic CI/CD pipeline",
    "PHASE 4: Networking & Security (2–3 weeks)\n• TCP/IP, DNS, firewalls, VPNs\n• Basic cybersecurity concepts\n• Understand HTTPS, authentication, and authorization",
    "PHASE 5: Full Project & Certifications\n• Build and deploy a complete web application\n• Get one cloud certification (AWS CCP or Azure AZ-900)\n• Prepare resume with 2–3 deployable projects"
  ],
  "ai_ml_engineering": [
    "PHASE 1: Math & Python (3 weeks)\n• Linear algebra, probability, statistics, calculus\n• Python: NumPy, pandas, matplotlib\n• Implement basic algorithms from scratch (linear regression, k-means)",
    "PHASE 2: Classical ML (3–4 weeks)\n• scikit-learn: classification, regression, clustering\n• Feature engineering, cross-validation, hyperparameter tuning\n• Work on 2–3 Kaggle datasets",
    "PHASE 3: Deep Learning (4 weeks)\n• Neural network fundamentals (feedforward, backpropagation)\n• CNNs for image tasks, RNNs/Transformers for text\n• PyTorch or TensorFlow — build and train models",
    "PHASE 4: Specialization (3–4 weeks)\n• Choose: NLP, Computer Vision, or Reinforcement Learning\n• Work on a domain-specific project\n• Learn model deployment (Flask API, Streamlit, or FastAPI)",
    "PHASE 5: MLOps & Portfolio\n• Model versioning, experiment tracking (MLflow/W&B)\n• Deploy a model to cloud (AWS SageMaker or GCP AI Platform)\n• Build a strong GitHub portfolio with documented projects"
  ],
  "data_science_engineering": [
    "PHASE 1: Python & Statistics (3 weeks)\n• Python fundamentals, pandas, NumPy\n• Descriptive statistics, probability distributions\n• Hypothesis testing, confidence intervals",
    "PHASE 2: SQL & Data Wrangling (2–3 weeks)\n• SQL queries: JOINs, subqueries, window functions\n• Data cleaning techniques with pandas\n• Working with messy, real-world datasets",
    "PHASE 3: Visualization & Storytelling (2–3 weeks)\n• matplotlib, seaborn, plotly\n• Tableau or Power BI for dashboards\n• Practice presenting insights to non-technical audience",
    "PHASE 4: ML & Experimentation (3–4 weeks)\n• Classification, regression, clustering with scikit-learn\n• A/B testing and experiment design\n• Feature engineering for real datasets",
    "PHASE 5: Portfolio & Interviews\n• Build 3 end-to-end data science projects (EDA → model → insights)\n• Practice SQL, statistics, and case study interviews\n• Publish projects on GitHub with clear documentation"
  ],
  "cybersecurity": [
    "PHASE 1: Foundations (3–4 weeks)\n• Linux command line mastery\n• Networking fundamentals: TCP/IP, DNS, HTTP, HTTPS\n• Python scripting for automation",
    "PHASE 2: Security Concepts (3 weeks)\n• OWASP Top 10 web vulnerabilities\n• Cryptography basics: symmetric, asymmetric, hashing\n• Network security: firewalls, IDS/IPS, VPNs",
    "PHASE 3: Hands-on Practice (4 weeks)\n• TryHackMe rooms (beginner → intermediate)\n• Nmap, Wireshark, Burp Suite, Metasploit basics\n• Participate in CTF competitions",
    "PHASE 4: Specialization (3–4 weeks)\n• Choose: web app security, network security, or cloud security\n• Learn SIEM tools (Splunk/ELK)\n• Study incident response procedures",
    "PHASE 5: Certification & Career\n• Get CompTIA Security+ or CEH\n• Build a cybersecurity lab (VirtualBox + Kali Linux + vulnerable VMs)\n• Document your CTF solves and security projects"
  ],
  "cloud_computing": [
    "PHASE 1: Linux & Networking (3 weeks)\n• Linux CLI, file system, permissions, processes\n• Networking: IP addressing, DNS, load balancing\n• SSH, firewall configuration",
    "PHASE 2: Cloud Platform Basics (3–4 weeks)\n• Choose AWS, Azure, or GCP\n• Compute (EC2/VMs), Storage (S3/Blob), Networking (VPC)\n• Deploy a simple web app to the cloud",
    "PHASE 3: Containers & Orchestration (3 weeks)\n• Docker: images, containers, Dockerfile, compose\n• Kubernetes: pods, services, deployments, namespaces\n• Deploy a multi-container app on K8s",
    "PHASE 4: IaC & CI/CD (3 weeks)\n• Terraform for infrastructure provisioning\n• CI/CD pipelines with GitHub Actions or Jenkins\n• Monitoring: Prometheus, Grafana, CloudWatch",
    "PHASE 5: Certification & Architecture\n• Get AWS Solutions Architect Associate or equivalent\n• Design a multi-tier, scalable cloud architecture\n• Document and present your cloud projects"
  ],
  "mechanical_engineering": [
    "PHASE 1: Engineering Fundamentals (4 weeks)\n• Engineering mechanics, strength of materials\n• Engineering drawing and dimensioning\n• Basic workshop practice",
    "PHASE 2: CAD & Modeling (3–4 weeks)\n• AutoCAD 2D drafting\n• SolidWorks or CATIA 3D modeling\n• Create detailed part and assembly models",
    "PHASE 3: Core Subjects (4–6 weeks)\n• Thermodynamics, fluid mechanics, heat transfer\n• Machine design: gears, bearings, shafts, springs\n• Manufacturing processes: casting, welding, machining",
    "PHASE 4: Simulation & Analysis (3 weeks)\n• FEA basics with ANSYS (stress, thermal analysis)\n• MATLAB for engineering computation\n• CFD concepts for fluid flow problems",
    "PHASE 5: Projects & GATE Prep\n• Build a SAE/FSAE vehicle component or a mechanical project\n• Prepare for GATE with previous year papers\n• Create a design portfolio with CAD models and analysis"
  ],
  "civil_engineering": [
    "PHASE 1: Surveying & Drawing (3–4 weeks)\n• Chain surveying, leveling, contouring\n• AutoCAD Civil 3D basics\n• Reading and creating construction drawings",
    "PHASE 2: Core Subjects (4–6 weeks)\n• Structural analysis: beams, trusses, frames\n• Concrete technology and RCC design\n• Soil mechanics and foundation engineering",
    "PHASE 3: Software Tools (3–4 weeks)\n• STAAD Pro or ETABS for structural analysis\n• Quantity estimation and costing\n• Primavera P6 for project scheduling",
    "PHASE 4: Specialized Areas (3–4 weeks)\n• Choose: structural, transportation, environmental, or water resources\n• BIM with Revit (optional but valuable)\n• Environmental impact assessment basics",
    "PHASE 5: GATE & Career Prep\n• Analyze previous GATE papers thoroughly\n• Site visit experience if possible\n• Prepare for PSU interviews with technical + GK"
  ],
  "electrical_engineering": [
    "PHASE 1: Circuit Fundamentals (3–4 weeks)\n• DC and AC circuit analysis\n• Network theorems (Thevenin, Norton, superposition)\n• MATLAB for circuit simulation",
    "PHASE 2: Machines & Power (4–6 weeks)\n• Electrical machines: transformers, DC and AC motors/generators\n• Power systems: generation, transmission, distribution\n• Power electronics: converters, inverters, choppers",
    "PHASE 3: Control & Instrumentation (3–4 weeks)\n• Control systems: transfer functions, Bode plots, stability\n• PLC programming basics (Siemens/Allen-Bradley)\n• Instrumentation and measurement systems",
    "PHASE 4: Specialized Area (3–4 weeks)\n• Choose: renewable energy, EV systems, smart grids, or power electronics\n• Learn ETAP or PSCAD for power system simulation\n• Study protection systems for power networks",
    "PHASE 5: GATE & Placement Prep\n• GATE exam is crucial for PSUs (NTPC, BHEL, Power Grid)\n• Solve previous year papers methodically\n• Prepare technical + HR interview questions"
  ],
  "ece_engineering": [
    "PHASE 1: Electronics Fundamentals (3–4 weeks)\n• Analog: diodes, BJT, FET, op-amp circuits\n• Digital: logic gates, flip-flops, counters, registers\n• Breadboard prototyping and basic circuit building",
    "PHASE 2: Embedded & Microcontrollers (3–4 weeks)\n• Arduino and ESP32 programming\n• Embedded C, interfacing sensors and actuators\n• Build IoT projects (temperature monitor, smart home)",
    "PHASE 3: Signal Processing & Communication (3–4 weeks)\n• Signals and systems fundamentals\n• Analog and digital communication systems\n• DSP basics with MATLAB",
    "PHASE 4: VLSI / Advanced (3–4 weeks)\n• Verilog/VHDL for digital design\n• FPGA implementation on Xilinx/Intel boards\n• PCB design with Eagle or KiCad",
    "PHASE 5: Specialization & Prep\n• Choose: VLSI design, embedded systems, RF, or IoT\n• Prepare for GATE ECE (crucial for PSUs and M.Tech)\n• Build a portfolio of 3–4 hardware/embedded projects"
  ],
  "chemical_engineering": [
    "PHASE 1: Chemistry & Math (3–4 weeks)\n• Physical chemistry, organic chemistry basics\n• Differential equations, numerical methods\n• Mass and energy balance calculations",
    "PHASE 2: Core Chemical Engineering (4–6 weeks)\n• Fluid mechanics, heat transfer, mass transfer\n• Chemical reaction engineering\n• Thermodynamics (phase equilibria, activity coefficients)",
    "PHASE 3: Process Engineering (3–4 weeks)\n• Aspen Plus or HYSYS simulation\n• Process flow diagrams, P&ID reading\n• Separation processes: distillation, extraction, absorption",
    "PHASE 4: Plant Design & Safety (3 weeks)\n• Plant design and economics\n• Process control fundamentals\n• Safety engineering: HAZOP, risk assessment",
    "PHASE 5: GATE & Placement Prep\n• GATE is essential for IOCL, BPCL, HPCL, ONGC\n• Solve previous year GATE papers\n• Prepare for PSU interview with technical fundamentals"
  ],
  "aerospace_engineering": [
    "PHASE 1: Math & Physics Foundation (3–4 weeks)\n• Advanced calculus, linear algebra, ODEs/PDEs\n• Classical mechanics and fluid mechanics\n• Engineering drawing and CAD basics (CATIA)",
    "PHASE 2: Aerodynamics & Structures (4–6 weeks)\n• Aerodynamics: airfoil theory, lift/drag, boundary layers\n• Aircraft structures: stress analysis, composite materials\n• Flight mechanics and stability",
    "PHASE 3: Propulsion & Systems (3–4 weeks)\n• Jet engines, rocket propulsion fundamentals\n• Avionics and control systems basics\n• Orbital mechanics for spacecraft",
    "PHASE 4: Simulation & Tools (3 weeks)\n• ANSYS Fluent or OpenFOAM for CFD\n• MATLAB/Simulink for flight simulation\n• XFLR5 for airfoil and wing design",
    "PHASE 5: GATE & Career Prep\n• GATE Aerospace for ISRO, HAL, ADA, NAL\n• Build a drone or model aircraft project\n• Prepare a research poster or technical paper"
  ],
  "biomedical_engineering": [
    "PHASE 1: Biology & Engineering Basics (3–4 weeks)\n• Human anatomy and physiology fundamentals\n• Basic electronics and circuit design\n• Python or MATLAB programming",
    "PHASE 2: Biomedical Instrumentation (3–4 weeks)\n• Biosensors, transducers, and measurement systems\n• ECG, EMG, EEG signal acquisition basics\n• Arduino-based biomedical projects",
    "PHASE 3: Medical Imaging & Biomaterials (3–4 weeks)\n• Imaging modalities: X-ray, CT, MRI, ultrasound principles\n• Biomaterials: metals, polymers, ceramics for implants\n• MATLAB for biomedical signal processing",
    "PHASE 4: Device Design & Regulations (3 weeks)\n• Medical device design process\n• FDA, CE marking, and ISO 13485 basics\n• 3D modeling with SolidWorks for medical devices",
    "PHASE 5: Projects & Career Prep\n• Build 2 biomedical projects (wearable sensor, diagnostic tool)\n• Prepare for GATE Biomedical or M.Tech interviews\n• Research internship at hospitals or med-tech companies"
  ],
  "robotics_engineering": [
    "PHASE 1: Electronics & Programming (3–4 weeks)\n• Arduino programming, sensor interfacing\n• C++ fundamentals for robotics\n• Python basics for scripting and prototyping",
    "PHASE 2: Mechanical & Control (3–4 weeks)\n• Robot kinematics (forward and inverse)\n• Motor types, actuator selection, gear mechanisms\n• Control theory: PID controllers, feedback systems",
    "PHASE 3: ROS & Simulation (4 weeks)\n• ROS (Robot Operating System) setup and tutorials\n• Gazebo simulation: build and simulate robots\n• Computer vision with OpenCV for object detection",
    "PHASE 4: Advanced Topics (3–4 weeks)\n• SLAM (Simultaneous Localization and Mapping)\n• Path planning algorithms (A*, RRT, Dijkstra)\n• Reinforcement learning for robotics (basics)",
    "PHASE 5: Project & Portfolio\n• Build an autonomous robot (line follower → obstacle avoidance → SLAM)\n• Participate in Robocon, e-Yantra, or FIRST Robotics\n• Document projects on GitHub with videos and explanations"
  ],
  "automobile_engineering": [
    "PHASE 1: Mechanical Foundations (3–4 weeks)\n• Engineering mechanics, strength of materials\n• IC engine fundamentals (2-stroke, 4-stroke, diesel/petrol)\n• Engineering drawing and AutoCAD",
    "PHASE 2: Vehicle Systems (4–6 weeks)\n• Vehicle dynamics: suspension, steering, braking\n• Transmission systems: manual, automatic, CVT\n• Vehicle body engineering and aerodynamics",
    "PHASE 3: CAD & Simulation (3–4 weeks)\n• CATIA or SolidWorks for vehicle component design\n• ANSYS for structural and thermal analysis\n• MATLAB/Simulink for vehicle dynamics simulation",
    "PHASE 4: EV & Modern Tech (3–4 weeks)\n• Electric vehicle powertrain: motors, batteries, BMS\n• ADAS and autonomous driving concepts\n• Automotive electronics and embedded systems basics",
    "PHASE 5: Competitions & Career\n• Participate in SAE Baja, Formula Student, or Shell Eco-marathon\n• Build a portfolio with vehicle design projects\n• Prepare for automotive company interviews (Tata, M&M, Hyundai)"
  ],
  "mechatronics_engineering": [
    "PHASE 1: Basics of All Three Domains (3–4 weeks)\n• Mechanical: CAD basics, mechanisms, actuators\n• Electronics: circuit design, sensors, microcontrollers\n• Software: C programming, embedded C basics",
    "PHASE 2: Microcontrollers & Embedded (3–4 weeks)\n• Arduino intermediate projects\n• ESP32 with WiFi/BLE for IoT\n• Motor control: stepper, servo, DC motors with drivers",
    "PHASE 3: PLC & Industrial Automation (3–4 weeks)\n• PLC programming (Siemens TIA Portal or Allen-Bradley)\n• Ladder logic, function blocks, HMI design\n• Pneumatics and hydraulics basics",
    "PHASE 4: Control & Integration (3 weeks)\n• Control systems: PID, feedback control\n• SCADA systems and industrial communication\n• Integrate sensors + actuators + PLC in a project",
    "PHASE 5: Industry 4.0 & Career\n• IoT for industrial applications\n• Digital twin concepts\n• Build a complete mechatronic system project\n• Target Siemens, Bosch, ABB, or automation companies"
  ],
  "environmental_engineering": [
    "PHASE 1: Science Foundations (3–4 weeks)\n• Environmental chemistry and microbiology\n• Hydrology and water resources basics\n• Ecology and biodiversity concepts",
    "PHASE 2: Core Environmental Engineering (4–6 weeks)\n• Water and wastewater treatment processes\n• Air pollution: sources, control technologies\n• Solid waste management: collection, treatment, disposal",
    "PHASE 3: Tools & Assessment (3–4 weeks)\n• Environmental Impact Assessment (EIA) methodology\n• GIS and remote sensing (ArcGIS or QGIS)\n• Air quality modeling (AERMOD basics)",
    "PHASE 4: Regulations & Sustainability (2–3 weeks)\n• Indian environmental laws (EPA, Water Act, Air Act)\n• International frameworks (Paris Agreement, SDGs)\n• Green building concepts (LEED, GRIHA)",
    "PHASE 5: Projects & Career Prep\n• Field study or internship at a treatment plant or EIA consultancy\n• Prepare for GATE Environmental Science\n• Build a GIS-based environmental project"
  ],
  "petroleum_engineering": [
    "PHASE 1: Geology & Fundamentals (3–4 weeks)\n• Petroleum geology: rock types, reservoir formations\n• Fluid mechanics and thermodynamics\n• Basic chemistry for petroleum",
    "PHASE 2: Core Petroleum Engineering (4–6 weeks)\n• Reservoir engineering: Darcy's law, material balance\n• Drilling engineering: drill bits, mud systems, casing\n• Production engineering: artificial lift, well testing",
    "PHASE 3: Software & Simulation (3–4 weeks)\n• Petrel for geological modeling\n• Eclipse or CMG for reservoir simulation\n• MATLAB for numerical computation",
    "PHASE 4: Advanced Topics (3 weeks)\n• Enhanced Oil Recovery (EOR) techniques\n• Well completion and workover operations\n• HSE (Health, Safety, Environment) in oil & gas",
    "PHASE 5: GATE & Career Prep\n• GATE Petroleum for ONGC, Oil India (top-paying PSUs)\n• SPE student chapter membership and events\n• Internship at ONGC, Cairn, or oilfield services company"
  ],
  "marine_engineering": [
    "PHASE 1: Basic Engineering (3–4 weeks)\n• Mechanical engineering fundamentals\n• Electrical engineering basics\n• Engineering drawing and workshop practice",
    "PHASE 2: Marine Systems (4–6 weeks)\n• Marine diesel engines (2-stroke, 4-stroke)\n• Ship construction: hull design, stability, buoyancy\n• Marine auxiliary systems: pumps, compressors, purifiers",
    "PHASE 3: Maritime Knowledge (3–4 weeks)\n• Marine electrical systems and automation\n• Maritime safety (SOLAS, MARPOL, ISM Code)\n• STCW basic safety training certification",
    "PHASE 4: Practical Training (3–4 weeks)\n• Workshop ship simulation\n• Engine room familiarization\n• Maintenance and troubleshooting procedures",
    "PHASE 5: License & Career\n• Clear Class IV Marine Engineer examination (DG Shipping)\n• Complete required sea time for license progression\n• Choose: sea-going career or shore-based engineering"
  ],
  "industrial_engineering": [
    "PHASE 1: Math & Basics (3–4 weeks)\n• Statistics, probability, and data analysis\n• Operations research: linear programming, assignment, transportation\n• Advanced Excel and data manipulation",
    "PHASE 2: Manufacturing & Quality (3–4 weeks)\n• Manufacturing processes overview\n• Quality control: SPC, control charts, Six Sigma concepts\n• Time and motion study, work measurement",
    "PHASE 3: Supply Chain & Logistics (3–4 weeks)\n• Supply chain management fundamentals\n• Inventory management: EOQ, JIT, safety stock\n• Lean manufacturing: 5S, Kaizen, value stream mapping",
    "PHASE 4: Tools & Simulation (3 weeks)\n• Simulation with Arena, FlexSim, or AnyLogic\n• SAP or ERP system basics\n• Data analytics with Python/R for operations",
    "PHASE 5: Certification & Career\n• Get Six Sigma Green Belt certified\n• Build a process improvement project portfolio\n• Prepare for operations consulting or management roles\n• Consider MBA for accelerated career growth"
  ]
};
