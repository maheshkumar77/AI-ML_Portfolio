'use client'
import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { 
  Github, 
  Linkedin, 
  Mail,
  Cpu, 
  Brain, 
  MessageSquare, 
  Code2, 
  Database, 
  Cloud,
  BarChart3,
  Network,
  Zap,
  Sparkles,
  ArrowRight,
  Terminal,
  ChevronRight,
  Crosshair
} from 'lucide-react';

const AIEngineerPage = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const [backgroundPattern, setBackgroundPattern] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Skill rotation
    const skillInterval = setInterval(() => {
      setActiveSkill(prev => (prev + 1) % 6);
    }, 3000);

    // Background pattern rotation
    const patternInterval = setInterval(() => {
      setBackgroundPattern(prev => (prev + 1) % 4);
    }, 8000);

    return () => {
      clearInterval(skillInterval);
      clearInterval(patternInterval);
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Code snippets for background animation
    const codeSnippets = [
      `import tensorflow as tf\nmodel = tf.keras.Sequential([\n  tf.keras.layers.Dense(128, activation='relu'),\n  tf.keras.layers.Dropout(0.2),\n  tf.keras.layers.Dense(10, activation='softmax')\n])`,
      `from transformers import pipeline\nnlp = pipeline("sentiment-analysis")\nresult = nlp("I love AI engineering!")`,
      `import torch\nimport torch.nn as nn\n\nclass NeuralNet(nn.Module):\n    def __init__(self):\n        super(NeuralNet, self).__init__()\n        self.linear_relu_stack = nn.Sequential(\n            nn.Linear(28*28, 512),\n            nn.ReLU(),\n            nn.Linear(512, 512),\n            nn.ReLU(),\n            nn.Linear(512, 10),\n        )`,
      `import numpy as np\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\ny = np.array([[0], [1], [1], [0]])`,
      `from sklearn.ensemble import RandomForestClassifier\nclf = RandomForestClassifier()\nclf.fit(X_train, y_train)\npredictions = clf.predict(X_test)`,
      `def train_model(data, labels):\n    model = create_model()\n    model.compile(optimizer='adam', \n                  loss='categorical_crossentropy',\n                  metrics=['accuracy'])\n    history = model.fit(data, labels, epochs=10, validation_split=0.2)`
    ];

    // Code elements for background
    const codeElements = [];
    const codeElementCount = 15;

    for (let i = 0; i < codeElementCount; i++) {
      codeElements.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        text: codeSnippets[Math.floor(Math.random() * codeSnippets.length)],
        dx: 0,
        dy: -Math.random() * 0.7 - 0.3,
        alpha: Math.random() * 0.2 + 0.15,
        fontSize: Math.floor(Math.random() * 10) + 12
      });
    }

    // Set font for code elements
    ctx.font = '12px "Fira Code", monospace';

    // Animation function
    const animate = () => {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background pattern based on current pattern state
      drawBackgroundPattern(ctx, canvas, backgroundPattern);

      // Draw code elements
      codeElements.forEach(element => {
        ctx.font = `${element.fontSize}px "Fira Code", monospace`;
        ctx.fillStyle = `rgba(110, 231, 183, ${element.alpha})`;
        
        // Split text into lines and draw each line
        const lines = element.text.split('\n');
        lines.forEach((line, i) => {
          ctx.fillText(line, element.x, element.y + (i * element.fontSize * 1.2));
        });

        // Update position
        element.x += element.dx;
        element.y += element.dy;
        
        // Reset position when off screen
        if (element.y < -150) {
          element.y = canvas.height + 20;
          element.x = Math.random() * canvas.width;
          element.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        }
      });
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [backgroundPattern]);

  // Function to draw different background patterns
  const drawBackgroundPattern = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, pattern: number) => {
    ctx.lineWidth = 0.5;
    
    switch(pattern) {
      case 0: // Hexagon pattern
        const hexSize = 50;
        const hexWidth = hexSize * 2;
        const hexHeight = Math.sqrt(3) * hexSize;
        
        for (let x = -hexWidth; x < canvas.width + hexWidth; x += hexWidth * 0.75) {
          for (let y = -hexHeight; y < canvas.height + hexHeight; y += hexHeight) {
            const hexX = x + (y % (hexHeight * 2) ? hexWidth * 0.375 : 0);
            const hexY = y;
            
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              const hx = hexX + hexSize * Math.cos(angle);
              const hy = hexY + hexSize * Math.sin(angle);
              if (i === 0) {
                ctx.moveTo(hx, hy);
              } else {
                ctx.lineTo(hx, hy);
              }
            }
            ctx.closePath();
            ctx.strokeStyle = `rgba(110, 231, 183, 0.1)`;
            ctx.stroke();
          }
        }
        break;
        
      case 1: // Circuit board pattern
        // Horizontal lines
        for (let y = 0; y < canvas.height; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.strokeStyle = `rgba(110, 231, 183, 0.08)`;
          ctx.stroke();
        }
        
        // Vertical lines with breaks
        for (let x = 0; x < canvas.width; x += 60) {
          for (let y = 0; y < canvas.height; y += 120) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + 80);
            ctx.strokeStyle = `rgba(110, 231, 183, 0.08)`;
            ctx.stroke();
          }
        }
        
        // Dots at intersections
        for (let x = 0; x < canvas.width; x += 60) {
          for (let y = 0; y < canvas.height; y += 40) {
            ctx.beginPath();
            ctx.arc(x, y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(110, 231, 183, 0.15)`;
            ctx.fill();
          }
        }
        break;
        
      case 2: // Wave pattern
        for (let i = 0; i < 5; i++) {
          const amplitude = 15 + i * 5;
          const frequency = 0.01 + i * 0.005;
          const yBase = canvas.height / 5 * (i + 0.5);
          
          ctx.beginPath();
          for (let x = 0; x < canvas.width; x += 2) {
            const y = yBase + amplitude * Math.sin(x * frequency + Date.now() * 0.0005);
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.strokeStyle = `rgba(110, 231, 183, ${0.15 - i * 0.02})`;
          ctx.stroke();
        }
        break;
        
      case 3: // Particle network
        const nodes = [];
        const nodeCount = 25;

        for (let i = 0; i < nodeCount; i++) {
          nodes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
          });
        }

        // Draw connections
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 150) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(110, 231, 183, ${0.2 * (1 - dist/150)})`;
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }

        // Draw nodes and update positions
        nodes.forEach(node => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(110, 231, 183, 0.4)';
          ctx.fill();
          
          // Update position with boundary check
          node.x += node.vx;
          node.y += node.vy;
          
          if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
          if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
        });
        break;
    }
  };

  const skills = [
    {
      title: "Machine Learning",
      icon: Brain,
      description: "Building predictive models with advanced algorithms",
      technologies: ["TensorFlow", "Scikit-learn", "XGBoost", "MLOps"]
    },
    {
      title: "Deep Learning",
      icon: Cpu,
      description: "Designing neural networks for complex problems",
      technologies: ["PyTorch", "Keras", "CNN", "RNN", "Transformers"]
    },
    {
      title: "Natural Language Processing",
      icon: MessageSquare,
      description: "Extracting insights from textual data",
      technologies: ["BERT", "GPT", "NLTK", "spaCy", "Hugging Face"]
    },
    {
      title: "Computer Vision",
      icon: BarChart3,
      description: "Enabling machines to interpret visual data",
      technologies: ["OpenCV", "YOLO", "GANs", "Image Segmentation"]
    },
    {
      title: "Data Engineering",
      icon: Database,
      description: "Building robust data pipelines for AI systems",
      technologies: ["Apache Spark", "Kafka", "Airflow", "BigQuery"]
    },
    {
      title: "MLOps & Deployment",
      icon: Cloud,
      description: "Taking models from research to production",
      technologies: ["Docker", "Kubernetes", "AWS SageMaker", "TF Serving"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden relative">
      <Head>
        <title>AI Engineer | Futuristic Portfolio</title>
        <meta name="description" content="Advanced AI Engineer Portfolio with Futuristic Design" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500&display=swap" rel="stylesheet" />
      </Head>

      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full opacity-40 transition-opacity duration-1000"
      />

      {/* Animated particles overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-purple-600/5 pointer-events-none"></div>

      <main className="container mx-auto px-4 py-12 relative z-10">
        {/* Header/Navigation */}
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
            <span className="text-emerald-400 font-mono">ai_engineer.exe</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#skills" className="text-emerald-300 hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="text-emerald-300 hover:text-white transition-colors">Projects</a>
            <a href="#about" className="text-emerald-300 hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-emerald-300 hover:text-white transition-colors">Contact</a>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="text-center mb-24">
          <div className={`transition-all duration-1000 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center bg-emerald-900/30 border border-emerald-500/30 rounded-full px-4 py-2 mb-6">
              <Sparkles size={16} className="text-emerald-400 mr-2" />
              <span className="text-emerald-300 text-sm">AI Engineer & Researcher</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
              Transforming Ideas
              <span className="block mt-2">With Intelligent Code</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
              Building the future of artificial intelligence through innovative machine learning solutions 
              and cutting-edge deep learning architectures.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-medium flex items-center justify-center group">
                Explore My Work <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-3 border border-emerald-500/30 rounded-lg font-medium hover:bg-emerald-900/20 transition-colors flex items-center">
                <Crosshair size={18} className="mr-2" /> View Skills
              </button>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-24">
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-emerald-400">AI</span> Specializations
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Expertise across the full spectrum of artificial intelligence development, from research to production deployment.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div 
                    key={index}
                    className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border transition-all duration-500 ${activeSkill === index ? 'border-emerald-500/50 shadow-lg shadow-emerald-500/20' : 'border-emerald-500/10 hover:border-emerald-500/30'}`}
                    onMouseEnter={() => setActiveSkill(index)}
                  >
                    <div className="flex items-start mb-4">
                      <div className="p-3 bg-emerald-900/50 rounded-lg mr-4">
                        <Icon className="text-emerald-400" size={24} />
                      </div>
                      <h3 className="text-xl font-semibold text-emerald-400">{skill.title}</h3>
                    </div>
                    <p className="text-gray-300 mb-4">{skill.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Preview */}
        <section id="projects" className="mb-24">
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Featured <span className="text-emerald-400">AI</span> Projects
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Real-world applications of machine learning and deep learning technologies.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-1 border border-emerald-500/20 group hover:border-emerald-500/40 transition-all duration-500">
                <div className="h-48 bg-gray-700 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <Zap className="text-emerald-400 relative z-10" size={48} />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">Predictive Maintenance System</h3>
                  <p className="text-gray-300 mb-4">ML system that predicts equipment failures before they happen, reducing downtime by 43%.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">TensorFlow</span>
                    <span className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">Time Series</span>
                    <span className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">Anomaly Detection</span>
                  </div>
                  <button className="text-emerald-400 flex items-center text-sm group-hover:translate-x-1 transition-transform">
                    View Project <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-1 border border-emerald-500/20 group hover:border-emerald-500/40 transition-all duration-500">
                <div className="h-48 bg-gray-700 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <MessageSquare className="text-emerald-400 relative z-10" size={48} />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">Advanced Chatbot Platform</h3>
                  <p className="text-gray-300 mb-4">Transformer-based conversational AI that handles customer queries with 94% accuracy.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">BERT</span>
                    <span className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">Transformers</span>
                    <span className="text-xs bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">NLP</span>
                  </div>
                  <button className="text-emerald-400 flex items-center text-sm group-hover:translate-x-1 transition-transform">
                    View Project <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-24">
          <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '37+', label: 'AI Projects' },
                { value: '94%', label: 'Accuracy Rate' },
                { value: '18', label: 'Technologies' },
                { value: '∞', label: 'Passion for AI' }
              ].map((stat, index) => (
                <div key={index} className="bg-gray-800/30 border border-emerald-500/10 rounded-lg p-6 text-center hover:border-emerald-500/30 transition-colors duration-500">
                  <div className="text-3xl font-bold text-emerald-400 mb-2">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="mb-16">
          <div className={`bg-gradient-to-r from-emerald-900/30 to-cyan-900/30 border border-emerald-500/20 rounded-2xl p-8 md:p-12 text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Let's Build the Future of AI Together</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Explore my GitHub to see the code behind these projects and more innovative AI solutions.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-medium flex items-center justify-center mx-auto group">
              Explore GitHub <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        
      </main>

      {/* Floating GitHub Link */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link 
          href="https://github.com/yourusername" 
          target="_blank"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 animate-pulse"
          aria-label="GitHub Profile"
        >
          <Github size={28} />
        </Link>
      </div>
    </div>
  );
};

export default AIEngineerPage;