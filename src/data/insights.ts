import { CareerInsights } from '@/types';

export const CAREER_INSIGHTS: Record<string, CareerInsights> = {
  "machine_learning_engineer": {
    "overview": "Machine Learning Engineers productionize models that power recommendations, ranking systems, and intelligent products. They work closely with data scientists and product teams.",
    "gettingStarted": "Start with strong Python fundamentals, then learn NumPy, pandas, and scikit-learn. Build small projects like spam classifiers or movie recommenders.",
    "skillBuilding": "Double down on statistics, linear algebra, and deep learning frameworks like PyTorch or TensorFlow. Learn how to evaluate models properly and handle real-world messy data.",
    "advancedGrowth": "Move towards ML Ops, large-scale systems, and experimentation platforms. Contribute to open-source libraries or research-oriented projects.",
    "interviewTips": "Expect questions on ML fundamentals, model evaluation, debugging, and system design. Practice explaining trade-offs and past projects clearly."
  },
  "frontend_engineer": {
    "overview": "Frontend Engineers craft the experiences users interact with. They bridge the gap between design and engineering and care deeply about polish and accessibility.",
    "gettingStarted": "Learn semantic HTML, modern CSS (Flexbox, Grid), and vanilla JavaScript. Recreate simple websites to practice layout and responsiveness.",
    "skillBuilding": "Adopt a major framework like React and TypeScript. Learn state management, routing, and how to consume APIs cleanly.",
    "advancedGrowth": "Focus on performance, accessibility, and design systems. Learn how to build and maintain component libraries at scale.",
    "interviewTips": "Prepare for JS fundamentals, CSS challenges, and small UI implementation tasks. Have a portfolio ready and be able to walk through your design decisions."
  },
  "data_scientist": {
    "overview": "Data Scientists sit at the intersection of statistics, programming, and business. They uncover insights and help ship data-informed products.",
    "gettingStarted": "Master Python, SQL, and basic statistics. Start with exploratory data analysis projects using public datasets.",
    "skillBuilding": "Learn experiment design, causal inference basics, and machine learning. Practice communicating insights to non-technical audiences.",
    "advancedGrowth": "Specialize in areas like recommendation systems, applied research, or experimentation platforms. Take ownership of key product metrics.",
    "interviewTips": "Expect SQL and statistics questions, plus a case-study style discussion about driving impact with data. Storytelling is a major differentiator."
  },
  "ios_engineer": {
    "overview": "iOS Engineers build experiences tailor-made for Apple's ecosystem. SwiftUI and modern patterns like MVVM enable fast iteration and high-quality results.",
    "gettingStarted": "Learn Swift syntax and basic Xcode workflows. Build a few simple apps using SwiftUI views and navigation.",
    "skillBuilding": "Adopt MVVM, learn Combine or async/await, and practice building offline-capable apps. Focus on architecture and testability.",
    "advancedGrowth": "Own large surfaces of an app, mentor others, and contribute to internal frameworks. Optimize performance and accessibility for a broad user base.",
    "interviewTips": "Practice Swift fundamentals, data structures, and building small SwiftUI screens quickly. Be prepared to discuss past architectural decisions and trade-offs."
  },
  "computer_engineering": {
    "overview": "Computer Engineers design hardware-software systems — from processors and embedded devices to full-scale computing platforms. They bridge electrical engineering and computer science.",
    "gettingStarted": "Master C/C++ and digital logic fundamentals. Build small projects with microcontrollers (Arduino, STM32). Learn data structures and algorithms.",
    "skillBuilding": "Dive into computer architecture, OS internals, and networking. Learn Verilog/VHDL for hardware description. Practice with FPGA development boards.",
    "advancedGrowth": "Specialize in VLSI design, embedded systems, or systems architecture. Contribute to open-source OS or hardware projects. Explore chip design tools.",
    "interviewTips": "Expect questions on computer architecture, OS concepts, C/C++ fundamentals, and digital logic. System design questions are common for senior roles."
  },
  "information_technology": {
    "overview": "IT Engineers build and manage the technology infrastructure businesses depend on — servers, databases, networks, cloud platforms, and enterprise applications.",
    "gettingStarted": "Learn web development basics (HTML, CSS, JavaScript), SQL for databases, and Linux command line. Get familiar with one cloud platform (AWS/Azure/GCP).",
    "skillBuilding": "Build full-stack applications, learn DevOps practices (CI/CD, Docker, Kubernetes), and understand networking and security fundamentals.",
    "advancedGrowth": "Architect enterprise-scale systems, specialize in cloud or security, lead DevOps transformation. Get certified in AWS/Azure/GCP.",
    "interviewTips": "Prepare for coding questions in Java/Python, system design, networking fundamentals, and scenario-based troubleshooting questions."
  },
  "ai_ml_engineering": {
    "overview": "AI/ML Engineers build systems that learn from data — recommendation engines, computer vision, NLP, and generative AI.",
    "gettingStarted": "Start with Python, statistics, and linear algebra. Learn scikit-learn for classical ML. Build small projects like spam classifiers or movie recommenders.",
    "skillBuilding": "Master deep learning frameworks (PyTorch/TensorFlow). Learn NLP and computer vision. Practice on Kaggle competitions.",
    "advancedGrowth": "Move into MLOps, large-scale model training, and research. Explore generative AI, reinforcement learning, or AI safety.",
    "interviewTips": "Expect ML theory questions (bias-variance, overfitting, evaluation metrics), coding in Python, and system design for ML pipelines."
  },
  "data_science_engineering": {
    "overview": "Data Science Engineers extract actionable insights from complex datasets using statistics, ML, and visualization to drive business decisions.",
    "gettingStarted": "Master Python, SQL, and basic statistics. Start with exploratory data analysis on public datasets. Learn pandas, matplotlib, and seaborn.",
    "skillBuilding": "Learn experiment design, causal inference, and ML fundamentals. Master Tableau or Power BI. Practice communicating insights.",
    "advancedGrowth": "Specialize in recommendation systems, experimentation platforms, or applied research. Take ownership of key product metrics.",
    "interviewTips": "Expect SQL queries, statistics questions, and case studies about driving impact with data. Storytelling is a major differentiator."
  },
  "cybersecurity": {
    "overview": "Cybersecurity Engineers protect systems, networks, and data from attacks. They design secure architectures, conduct penetration testing, and respond to incidents.",
    "gettingStarted": "Learn Linux deeply, understand networking (TCP/IP, DNS, HTTP). Practice on TryHackMe and Hack The Box. Learn Python scripting.",
    "skillBuilding": "Study cryptography, web application security (OWASP Top 10), and network security tools (Wireshark, Nmap, Burp Suite).",
    "advancedGrowth": "Specialize in cloud security, threat intelligence, or security architecture. Get OSCP or CISSP certified.",
    "interviewTips": "Prepare for scenario-based questions on incident response, network analysis, and vulnerability assessment. CTF experience is a strong signal."
  },
  "cloud_computing": {
    "overview": "Cloud Engineers design, deploy, and manage cloud infrastructure that powers modern applications — from startups to global enterprises.",
    "gettingStarted": "Learn Linux administration, basic networking, and one cloud platform (start with AWS Free Tier). Understand VMs, storage, and cloud networking.",
    "skillBuilding": "Master Docker and Kubernetes. Learn Infrastructure as Code (Terraform). Build CI/CD pipelines. Get your first cloud certification.",
    "advancedGrowth": "Design multi-cloud architectures, implement FinOps, specialize in cloud security or platform engineering.",
    "interviewTips": "Expect architecture design questions, troubleshooting scenarios, and deep knowledge of at least one cloud platform. Certifications matter."
  },
  "mechanical_engineering": {
    "overview": "Mechanical Engineers design, analyze, and manufacture mechanical systems — from micro-scale medical devices to massive power plants.",
    "gettingStarted": "Master engineering drawing and CAD tools (AutoCAD, SolidWorks). Build strong fundamentals in mechanics, thermodynamics, and materials.",
    "skillBuilding": "Learn FEA simulation (ANSYS), manufacturing processes, and machine design. Work on SAE/FSAE projects.",
    "advancedGrowth": "Specialize in thermal design, automotive, aerospace structures, or robotics. Learn Python/MATLAB for computational work.",
    "interviewTips": "Prepare for core subjects (thermodynamics, strength of materials, machine design). GATE score is crucial for PSU/M.Tech."
  },
  "civil_engineering": {
    "overview": "Civil Engineers design and build the infrastructure that shapes cities — roads, bridges, buildings, dams, and water systems.",
    "gettingStarted": "Learn AutoCAD Civil 3D and basic surveying. Build strong fundamentals in structural analysis and concrete technology.",
    "skillBuilding": "Master STAAD Pro or ETABS for structural analysis. Learn BIM (Revit). Practice estimation and quantity surveying.",
    "advancedGrowth": "Specialize in structural, geotechnical, or transportation engineering. Learn project management (Primavera P6).",
    "interviewTips": "GATE exam is essential for M.Tech and PSU recruitment. Prepare for structural analysis and construction management cases."
  },
  "electrical_engineering": {
    "overview": "Electrical Engineers design power generation, transmission, and distribution systems. The renewable energy revolution makes this field more exciting than ever.",
    "gettingStarted": "Build strong fundamentals in circuit theory, electromagnetic theory, and electrical machines. Learn MATLAB for simulation.",
    "skillBuilding": "Master power systems analysis (ETAP), control systems, and power electronics. Learn PLC programming.",
    "advancedGrowth": "Specialize in renewable energy, EV powertrain, smart grids, or power electronics. Get CEM certified.",
    "interviewTips": "GATE is the gateway to PSUs like NTPC, BHEL, Power Grid. Prepare for power systems, machines, and control systems."
  },
  "ece_engineering": {
    "overview": "ECE Engineers design electronic circuits, semiconductor chips, and communication systems. From 5G to chip design, the field is diverse and high-demand.",
    "gettingStarted": "Learn analog and digital electronics, microcontroller programming (Arduino, ESP32). Practice circuit design and prototyping.",
    "skillBuilding": "Master Verilog/VHDL for VLSI, signal processing, and embedded C. Build IoT projects. Learn PCB design tools.",
    "advancedGrowth": "Specialize in VLSI/chip design, RF engineering, or embedded systems. Cadence/Synopsys expertise is highly valued.",
    "interviewTips": "Expect analog/digital circuit questions, signal processing, and embedded systems. GATE is important for PSUs and M.Tech."
  },
  "chemical_engineering": {
    "overview": "Chemical Engineers design processes that convert raw materials into products — fuels, pharmaceuticals, plastics, and chemicals at industrial scale.",
    "gettingStarted": "Build strong fundamentals in chemistry, thermodynamics, and fluid mechanics. Learn process flow diagrams and mass/energy balances.",
    "skillBuilding": "Master Aspen Plus/HYSYS for process simulation. Study reaction engineering and separation processes.",
    "advancedGrowth": "Specialize in petroleum refining, pharma processing, or materials engineering. Learn Six Sigma. Move into plant management.",
    "interviewTips": "GATE is essential for PSU oil companies (IOCL, BPCL, ONGC). Prepare for process design and mass transfer questions."
  },
  "aerospace_engineering": {
    "overview": "Aerospace Engineers design aircraft, spacecraft, and propulsion systems. It's one of the most ambitious engineering fields.",
    "gettingStarted": "Build strong foundations in aerodynamics, flight mechanics, and structural analysis. Learn MATLAB for numerical computation.",
    "skillBuilding": "Master CFD tools (ANSYS Fluent, OpenFOAM), CAD (CATIA), and structural FEA. Study propulsion and orbital mechanics.",
    "advancedGrowth": "Specialize in aerodynamics, propulsion, avionics, or satellite systems. Target ISRO, HAL, or private space startups.",
    "interviewTips": "GATE Aerospace is the path to ISRO and HAL. Prepare for aerodynamics, structures, and propulsion fundamentals."
  },
  "biomedical_engineering": {
    "overview": "Biomedical Engineers apply engineering to healthcare — designing medical devices, imaging systems, prosthetics, and diagnostic tools.",
    "gettingStarted": "Learn human anatomy basics alongside electronics and programming. Start with Arduino-based biomedical projects.",
    "skillBuilding": "Study biomedical instrumentation, medical imaging, and regulatory standards (FDA, CE marking). Learn MATLAB.",
    "advancedGrowth": "Specialize in medical devices, tissue engineering, or bioinformatics. Get ISO 13485 knowledge.",
    "interviewTips": "Prepare for instrumentation, signal processing, and medical device design questions. Regulatory knowledge is a differentiator."
  },
  "robotics_engineering": {
    "overview": "Robotics Engineers build robots that sense, think, and act — from industrial arms to autonomous vehicles to surgical robots.",
    "gettingStarted": "Start with Arduino/Raspberry Pi projects. Learn C++ and Python. Build a simple line-following or obstacle-avoiding robot.",
    "skillBuilding": "Master ROS, computer vision (OpenCV), and control theory. Build complex robots with SLAM and path planning.",
    "advancedGrowth": "Specialize in autonomous navigation, manipulation, or human-robot interaction. Learn reinforcement learning for robotics.",
    "interviewTips": "Expect C++ coding, control systems theory, and robotics-specific questions. ROS experience and project portfolio are strong signals."
  },
  "automobile_engineering": {
    "overview": "Automobile Engineers design vehicles — from IC engine cars to EVs and autonomous driving systems. The industry is undergoing its biggest transformation ever.",
    "gettingStarted": "Learn mechanical fundamentals (dynamics, thermodynamics). Master CATIA or SolidWorks for vehicle design.",
    "skillBuilding": "Study EV powertrain, battery management, and vehicle dynamics. Learn MATLAB/Simulink. Join SAE student competitions.",
    "advancedGrowth": "Specialize in EV technology, ADAS, NVH, or automotive embedded systems. Target Tesla, Tata Motors EV, or Ather Energy.",
    "interviewTips": "Prepare for vehicle dynamics, powertrain systems, and material science questions. SAE competition experience is highly valued."
  },
  "mechatronics_engineering": {
    "overview": "Mechatronics Engineers combine mechanical, electronic, and software engineering to create intelligent products and smart manufacturing systems.",
    "gettingStarted": "Learn electronics basics, microcontroller programming (Arduino), and mechanical CAD. Build simple automated systems.",
    "skillBuilding": "Master PLC programming (Siemens/Allen-Bradley), industrial communication protocols, and control systems design.",
    "advancedGrowth": "Specialize in industrial automation, CNC, or Industry 4.0. Get certified in Siemens or Rockwell platforms.",
    "interviewTips": "Prepare for PLC programming, control systems, sensor interfacing, and embedded systems questions."
  },
  "environmental_engineering": {
    "overview": "Environmental Engineers protect the environment through sustainable engineering — water treatment, air pollution control, waste management, and climate solutions.",
    "gettingStarted": "Build foundations in chemistry, biology, and civil engineering basics. Learn environmental laws and regulations.",
    "skillBuilding": "Master water/wastewater treatment design, air quality modeling (AERMOD), and GIS tools. Study EIA methodology.",
    "advancedGrowth": "Specialize in sustainability consulting, climate adaptation, or green building (LEED). Work with international organizations.",
    "interviewTips": "GATE Environmental Science for M.Tech/govt roles. Prepare for treatment design, EIA, and regulatory compliance questions."
  },
  "petroleum_engineering": {
    "overview": "Petroleum Engineers extract oil and gas from underground reservoirs. It's among the highest-paying engineering fields globally.",
    "gettingStarted": "Build foundations in geology, fluid mechanics, and thermodynamics. Learn reservoir fundamentals at specialized institutes.",
    "skillBuilding": "Master reservoir simulation software (Petrel, Eclipse, CMG). Study drilling engineering and enhanced oil recovery.",
    "advancedGrowth": "Specialize in reservoir engineering, subsea engineering, or energy transition (CCS, hydrogen).",
    "interviewTips": "GATE Petroleum is the gateway to ONGC and Oil India. Prepare for reservoir engineering and drilling questions."
  },
  "marine_engineering": {
    "overview": "Marine Engineers design and maintain ship systems — propulsion, power, HVAC, and safety. Merchant Navy offers tax-free salaries and world travel.",
    "gettingStarted": "Join a recognized marine engineering college (MERI Mumbai, IMU). Build strong mechanical and electrical fundamentals.",
    "skillBuilding": "Study marine propulsion, ship construction, and auxiliary systems. Get STCW basic safety training.",
    "advancedGrowth": "Progress through license grades (Class IV to Class I). Specialize in LNG ships, offshore engineering, or naval architecture.",
    "interviewTips": "Prepare for marine systems, diesel engine, and shipboard safety questions. DG Shipping competency exams are career milestones."
  },
  "industrial_engineering": {
    "overview": "Industrial Engineers optimize processes, supply chains, and organizations to reduce waste, improve quality, and increase productivity.",
    "gettingStarted": "Learn operations research basics, statistics, and advanced Excel. Understand manufacturing processes and quality concepts.",
    "skillBuilding": "Master supply chain management, simulation tools (Arena, FlexSim), and data analytics. Get Six Sigma Green Belt certified.",
    "advancedGrowth": "Specialize in supply chain optimization, management consulting, or operations analytics. MBA is a common growth path.",
    "interviewTips": "Prepare for case studies on process improvement, operations research problems, and data analysis. Six Sigma knowledge expected."
  }
};
