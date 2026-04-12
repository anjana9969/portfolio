export interface ProjectStep {
  title: string;
  description: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  category: "Mechanical" | "Product" | "Assemblies" | "Rendering" | "3D Printing";
  thumbnail: string;
  tools: string[];
  duration: string;
  steps: ProjectStep[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
}

export const INTERNSHIPS: Experience[] = [
  {
    role: "Engineering Intern",
    company: "DCSL Breweries Lanka Ltd. (Formerly HEINEKEN Lanka Ltd.)",
    duration: "Jul 2024 - Oct 2024"
  },
  {
    role: "Engineering Intern",
    company: "HEINEKEN Lanka Limited",
    duration: "Jul 2023 - Oct 2023"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "glue-tab-puller",
    title: "Ergonomic PDR Glue Tab Puller",
    shortDescription: "A precision-engineered handheld tool for Paintless Dent Repair, optimized for one-handed operation and mechanical leverage.",
    category: "Mechanical",
    thumbnail: "/pdr-video.mp4",
    tools: ["SolidWorks", "Mechanical Design", "Prototyping"],
    duration: "2 Weeks",
    steps: [
      {
        title: "Project Goals & Conceptualization",
        description: "The primary goal was to design a compact, one-handed DIY tool for PDR, replacing bulky traditional slide hammers. Methodology involved translating initial pencil sketches into a functional mechanical layout with a focus on ergonomics.",
        image: "/pdr-sketch.jpeg"
      },
      {
        title: "Mechanical Engineering & Section Analysis",
        description: "Detailed CAD cross-section analysis to develop a dual-linkage leverage system. This mechanism converts vertical trigger pressure into high-force axial pulling power, essential for effective dent removal.",
        image: "/pdr-section.jpeg"
      },
      {
        title: "Functional Animation",
        description: "3D animation demonstrating the mechanical movement of the trigger and the axial pull of the glue tab, validating the ergonomic one-handed operation.",
        image: "/pdr-animation.mp4"
      },
      {
        title: "3D Rendering - Perspective A",
        description: "First photorealistic render showing the metallic red anodized finish and the silver-toned mechanical core. Optimized for durability and professional aesthetic.",
        image: "/pdr-render1.jpeg"
      },
      {
        title: "3D Rendering - Perspective B",
        description: "Secondary render highlighting the ergonomic grip and the precision-machined base, ensuring stability during the pulling process.",
        image: "/pdr-render2.jpeg"
      }
    ]
  },
  {
    id: "geuda-furnace",
    title: "GEUDA Gem Stone Heating Furnace",
    shortDescription: "A high-temperature electric furnace designed for small-scale geuda stone treatment, featuring IoT monitoring and PID control.",
    category: "Mechanical",
    thumbnail: "/HT2.jpeg",
    tools: ["SolidWorks", "ANSYS", "ESP32", "IoT", "PID Control"],
    duration: "12 Weeks",
    steps: [
      {
        title: "Problem Statement & Aim",
        description: "Traditional gem heating furnaces in Sri Lanka are often large-scale, energy-intensive, and suffer from temperature fluctuations. This project aimed to develop a compact, energy-efficient, and affordable electric furnace specifically for small-scale geuda stone treatment.",
        image: "/HT2.jpeg"
      },
      {
        title: "Methodology & Thermal Analysis",
        description: "The design process involved crucible design (Graphite), insulation selection (99% Alumina Fiber Board), and rigorous thermal analysis. ANSYS simulations were conducted to visualize temperature distribution and validate insulation effectiveness at target temperatures of 1800°C.",
        image: "/HT-analysis.mp4"
      },
      {
        title: "Control System & Results",
        description: "Integrated an ESP32-based control system with PID regulation and IoT capabilities for remote monitoring via Blynk. The final prototype achieved a crucible temperature of 1650°C while maintaining a safe outer surface temperature of 50°C.",
        image: "/HT1.jpeg"
      }
    ]
  },
  {
    id: "lincoln-mirrors",
    title: "1960s Lincoln Continental Digital Side Mirrors",
    shortDescription: "Reverse-engineered digital side mirrors for a classic 1960s Lincoln Continental, replacing traditional mirrors with high-definition cameras while maintaining vintage aesthetics.",
    category: "Mechanical",
    thumbnail: "/LIN-animation.mp4",
    tools: ["SolidWorks", "Reverse Engineering", "3D Printing", "Precision Design"],
    duration: "2 Weeks",
    steps: [
      {
        title: "Conceptual Sketches & Ideation",
        description: "A series of hand-drawn sketches exploring the integration of modern camera technology into the classic 1960s Lincoln Continental mirror silhouette, based on precise client requirements.",
        image: "/LIN1.jpeg"
      },
      {
        title: "Design Revision 1",
        description: "First iteration of the 3D model, focusing on the internal cavity for the camera sensor and wiring harness.",
        image: "/LIN-RIV-1.jpeg"
      },
      {
        title: "Design Revision 2",
        description: "Refining the exterior surfaces for a smoother, more 'factory-original' look while optimizing for manufacturing.",
        image: "/LIN-RIV-2.jpeg"
      },
      {
        title: "3D Printed Prototype - Fitment Test",
        description: "Initial 3D print used to verify the mounting hole alignment and overall scale against the vehicle's door panel.",
        image: "/LIN-3D-1.jpeg"
      },
      {
        title: "3D Printed Prototype - Final Form",
        description: "High-resolution 3D print to evaluate surface quality and ergonomic feel before final production.",
        image: "/LIN-3D-2.jpeg"
      },
      {
        title: "Final Render - Perspective A",
        description: "Photorealistic visualization of the mirror with a high-gloss chrome finish, matching the Lincoln's iconic trim.",
        image: "/LIN-Render1.jpg"
      },
      {
        title: "Final Render - Perspective B",
        description: "Showcasing the integrated camera lens and the seamless transition between the mirror body and the mount.",
        image: "/LIN-Render2.jpg"
      }
    ]
  },
  {
    id: "drone-shell",
    title: "Custom Drone Shell Modification",
    shortDescription: "3D modeling of a custom drone shell based on an existing design, incorporating specific client modifications for improved aerodynamics and aesthetics.",
    category: "Product",
    thumbnail: "/drone.mp4",
    tools: ["SolidWorks", "Surface Modeling", "Reverse Engineering", "3D Rendering"],
    duration: "1 Week",
    steps: [
      {
        title: "Client Brief & Reference Analysis",
        description: "Analyzing the client's reference images from an existing product and identifying the specific aerodynamic and structural modifications required.",
        image: "/drone asked .png"
      },
      {
        title: "3D Model - Perspective A",
        description: "Detailed 3D model showcasing the modified drone shell with updated surface transitions and structural geometry.",
        image: "/drone render1.jpg"
      },
      {
        title: "3D Model - Perspective B",
        description: "Alternative view of the 3D model highlighting the tailored aerodynamic profile and structural enhancements requested by the client.",
        image: "/drone render2.jpg"
      }
    ]
  },
  {
    id: "rack-pinion-clamp",
    title: "Rack & Pinion Tightening Clamp",
    shortDescription: "A high-speed tightening clamp mechanism powered by a rack and pinion gear system, converting rotational motion into linear clamping force for industrial operations.",
    category: "Assemblies",
    thumbnail: "/tightning clamp-vid.mp4",
    tools: ["SolidWorks", "Mechanical Design", "Kinematics", "Assembly"],
    duration: "4 Days",
    steps: [
      {
        title: "Project Objectives & Conceptualization",
        description: "Designed a high-speed clamping mechanism to reduce tightening time and improve operator ergonomics compared to conventional screw-based clamps.",
        image: "/TC-1.jpg"
      },
      {
        title: "Working Principle & Kinematics",
        description: "Engineered the motion conversion system where a rotating pinion gear engages with a linear rack, translating rotary motion into controlled linear clamping force.",
        image: "/tightning clamp-vid.mp4"
      },
      {
        title: "Component Design & Assembly",
        description: "Modeled the main components including the base frame, fixed/movable jaws, rack, pinion gear, handle, and alignment guide rails.",
        image: "/TC-2.jpg"
      }
    ]
  },
  {
    id: "cr27-door-handle",
    title: "Toyota Townace CR27 Door Handle",
    shortDescription: "Reverse engineered and 3D printed a fully functional ABS replacement for a rare and expensive OEM Toyota Townace CR27 dicky door handle.",
    category: "3D Printing",
    thumbnail: "/CR27-3D.jpeg",
    tools: ["SolidWorks", "Reverse Engineering", "3D Printing", "ABS Material"],
    duration: "3 Days",
    steps: [
      {
        title: "Problem & Reverse Engineering",
        description: "The original OEM handle was broken, rare, and expensive to replace. The broken pieces were carefully measured and reverse-engineered to recreate the exact geometry.",
        image: "/CR27-Reverse Engineered.jpeg"
      },
      {
        title: "3D Modeling - Initial Draft",
        description: "Translating the precise measurements into a robust 3D CAD model, ensuring all mounting points and mechanical linkages match the original vehicle specifications.",
        image: "/CR27-3D.jpeg"
      },
      {
        title: "3D Modeling - Refinement",
        description: "Refining the structural integrity of the model to withstand the mechanical stress of opening the dicky door, optimizing it for the 3D printing process.",
        image: "/CR27-3D2.jpeg"
      },
      {
        title: "Final 3D Printed Part",
        description: "The final handle was 3D printed using durable ABS plastic to ensure high strength, temperature resistance, and full functionality as a direct OEM replacement.",
        image: "/CR27-Printed.jpeg"
      }
    ]
  },
  {
    id: "mini-camera-enclosure",
    title: "Mini Thumb Camera Enclosure",
    shortDescription: "Ultra-compact custom housing designed around a client-provided PCB and camera module, optimized for the absolute minimum spatial footprint.",
    category: "Product",
    thumbnail: "/PCB-2.jpeg",
    tools: ["SolidWorks", "Enclosure Design", "DFM", "Compact Packaging"],
    duration: "5 Days",
    steps: [
      {
        title: "Component Analysis & Layout",
        description: "Analyzing the client-provided PCB and camera module 3D models to determine the tightest possible packaging configuration.",
        image: "/PCB-1.jpeg"
      },
      {
        title: "Enclosure Design & Optimization",
        description: "Designing the ultra-compact housing, ensuring proper fitment, structural integrity, and minimal wall thickness without compromising durability.",
        image: "/PCB-2.jpeg"
      },
      {
        title: "Final Assembly Visualization",
        description: "Final 3D visualization of the complete assembly, demonstrating the seamless integration of the internal electronics within the custom thumb-sized enclosure.",
        image: "/PCB-3.jpeg"
      }
    ]
  },
  {
    id: "3d-printed-showcase",
    title: "3D Printed Products Showcase",
    shortDescription: "A curated collection of various 3D printed products, parts, and prototypes demonstrating print quality, material versatility, and functional applications.",
    category: "3D Printing",
    thumbnail: "/3D-thumbnail.mp4",
    tools: ["3D Printing", "Rapid Prototyping", "FDM/SLA", "Manufacturing"],
    duration: "Ongoing",
    steps: [
      {
        title: "3D Printed Part 1",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-1.jpeg"
      },
      {
        title: "3D Printed Part 2",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-2.jpeg"
      },
      {
        title: "3D Printed Part 3",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-3.jpeg"
      },
      {
        title: "3D Printed Part 4",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-4.jpeg"
      },
      {
        title: "3D Printed Part 5",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-5.jpeg"
      },
      {
        title: "3D Printed Part 6",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-6.jpeg"
      },
      {
        title: "3D Printed Part 7",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-7.jpeg"
      },
      {
        title: "3D Printed Part 8",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-8.jpeg"
      },
      {
        title: "3D Printed Part 9",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-9.jpeg"
      },
      {
        title: "3D Printed Part 10",
        description: "Showcase of a custom 3D printed product.",
        image: "/3D-11.jpeg"
      }
    ]
  }
];

export const SKILLS = [
  { name: "SolidWorks", level: 95, icon: "Box" },
  { name: "AutoCAD", level: 85, icon: "FileText" },
  { name: "3D Modeling", level: 98, icon: "Box" },
  { name: "Product Development", level: 92, icon: "Lightbulb" },
  { name: "3D Rendering", level: 90, icon: "Image" },
  { name: "3D Printing", level: 88, icon: "Printer" }
];

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "novachich",
    role: "Croatia",
    text: "Working with this freelancer was an excellent experience from start to finish. The design turned out visually impressive and much better than I initially expected. Communication was clear and fluent, and they understood every detail of the project without any issues. They were very responsive throughout the entire process, providing updates quickly and always ready to adjust or refine the model when needed. The final result exceeded my expectations both in quality and professional execution. Highly recommended — great work, great communication, and a truly reliable collaborator.",
    rating: 5,
    avatar: "https://picsum.photos/seed/novachich/100/100"
  },
  {
    name: "dustandthings",
    role: "United Kingdom",
    text: "Anji truly IMPRESSED with their exceptional eye for detail and visual flair in the industrial and product design project! Working with them was a breeze due to their remarkable cooperation, swift responses, and timely delivery. 🙌 Highly recommend!",
    rating: 5,
    avatar: "https://picsum.photos/seed/dustandthings/100/100"
  },
  {
    name: "mars1234567",
    role: "United Arab Emirates",
    text: "I had an excellent experience working with this 3D designer. He delivered the project very quickly, without compromising on quality, and his pricing was affordable compared to others in the market. What really stood out was his creative problem-solving. He approached the design with a fresh perspective and offered an alternative structural idea that made the final model stronger, more stable, and better engineered. This added a lot of value and showed real expertise. Overall, highly recommended for anyone looking for fast delivery, great prices, and a designer who truly thinks beyond the basics.",
    rating: 5
  },
  {
    name: "hertacles",
    role: "United States",
    text: "Anji is a top-tier professional in Industrial & Product Design who truly WOWED me with their creativity and professionalism. The project not only exceeded my expectations but was delivered on time with outstanding POLITENESS. I couldn't have asked for a better experience—thank you, Anji! 👏",
    rating: 5,
    avatar: "https://picsum.photos/seed/hertacles/100/100"
  },
  {
    name: "erayse",
    role: "United States",
    text: "Part 4 of 5 total parts needed for a project that would have taken weeks, if not months with another designer. This product is now being printed via my 3d printer and will be assembled by the end of the day. No one better!",
    rating: 5,
    avatar: "https://picsum.photos/seed/erayse/100/100"
  },
  {
    name: "archaic_night",
    role: "United States",
    text: "He did an amazing job bringing my questionably messy sketches to life in great detail, while filling in some technical gaps that I overlooked. We now have a great starting point that we can deliver to the factory to get our item customized and created.",
    rating: 5
  },
  {
    name: "clazivaz",
    role: "United States",
    text: "I was in a tight spot and Anji saved me in the 11th hour. He had my rendering task completed within 24 hours. His services were unexpectedly needed, when manufacturer failed to deliver suitable images of my customized product -talking dog buttons. I was ignorant and Anji was so polite and patient. Job done. Saved my product delivery from being detained for 6 weeks. Long story...But the short story is; I was fortunate to find Anji and will come back to him when I need another 3d rendering.",
    rating: 5,
    avatar: "https://picsum.photos/seed/clazivaz/100/100"
  },
  {
    name: "hattobos",
    role: "Germany",
    text: "The collaboration with this designer was overall very positive. The work was carried out in a professional and careful manner. One of the most noticeable strengths is the ability to understand complex ideas and translate them into clear and structured designs. Even when the original description was partly technical or abstract, the concept was understood and implemented correctly. The quality of the work shows a solid understanding of proportions, geometry, and technical details. Especially in constructions or precise models, it is important that measurements, angles, and structures are implemented accurately. In this project it was clear that the work was done with a high level of precision.",
    rating: 5
  }
];
