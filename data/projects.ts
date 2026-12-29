import type { StaticImageData } from "next/image";

import cloudGardenEmpty from "@/public/projects/cloud-garden-empty.png";
import cloudGardenPlant from "@/public/projects/cloud-garden-plant.png";
import cloudGarden from "@/public/projects/cloud-garden.png";
import cloudGardenRemove from "@/public/projects/cloud-garden-remove.png";
import cloudGardenUpdate from "@/public/projects/cloud-garden-update.png";
import room4u from "@/public/projects/room4u.png";
import room4uEmployee from "@/public/projects/room4u-employee.png";
import room4uCustomer from "@/public/projects/room4u-customer.png";
import room4uRooms from "@/public/projects/room4u-rooms.png";
import carHms from "@/public/projects/car-hms.png";
import carHmsHikes from "@/public/projects/car-hms-hikes.png";
import carHmsHikeMap from "@/public/projects/car-hms-hike-map.png";
import carHmsGuestProfile from "@/public/projects/car-hms-guest-profile.png";
import smartMat from "@/public/projects/smart-mat.jpg";
import smartMatHome from "@/public/projects/smart-mat-home.png";
import smartMatSettings from "@/public/projects/smart-mat-settings.png";

export type Project = {
  name: string;
  tagline: string;
  description?: string; // longer text shown only on the featured card
  date: string;         // "YYYY-MM" — used for sorting only
  period: string;       // human-readable date range e.g. "Nov 2025 – Present"
  featured: boolean;    // exactly one project should be featured
  imageSrc?: StaticImageData;    // thumbnail used on grid cards
  images?: StaticImageData[];    // slideshow images for the featured card
  teamProject?: boolean;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  youtubeUrl?: string;
};

export const projects: Project[] = [
  {
  name: "CloudGarden",
  tagline: "A Cloud-Native Simulation of Resource Lifecycle Management",
  description: `Models plant health as if they were cloud resources: they have state transitions, background schedulers monitoring them, and can enter "service failure" states if neglected.`, 
  date: "2026-12",         
  period: "November 2025 – Present",    
  featured: true,    
  imageSrc: cloudGardenEmpty,
  images: [cloudGardenEmpty, cloudGardenPlant, cloudGarden, cloudGardenRemove, cloudGardenUpdate],
  techStack: [ "Java", "Spring Boot", "React", "Docker", "Kubernetes (Minikube)", "Claude Code"],
  githubUrl: "https://github.com/DBordeianu1/CloudGarden",
  },
  {
  name: "The Smart Mat PU-2101",
  tagline: "A smart device engineered for a real client",
  description: "Integrates a web app and an ESP32-controlled device over Wi-Fi to enable two-way communication between a dog and their owner. Designed with accessibility in mind, it lets the owner trigger sounds and lights, adjust volume and brightness, and do much more, while four pressure sensors let the dog respond.",
  date: "2026-12",
  period: "September 2026 – December 2026",    
  featured: true,    
  teamProject: true,
  imageSrc: smartMat,
  images: [smartMat, smartMatHome, smartMatSettings],
  techStack: [ "ESP32", "C/C++", "Arduino IDE", "React", "JavaScript", "HTML/CSS"],
  githubUrl: "https://github.com/DBordeianu1/smart-mat",
  youtubeUrl: "https://youtu.be/gPsI_p6gsmA",
  },
  {
  name: "CAR-HMS",
  tagline: "The Cairn Hiking Event Management System (CAR-HMS)",
  description: "Organizes NCC trail hikes for a fictional hiking club. Lets hikers register with an invitation code, find hikes on a map, and enroll. The system sends email reminders before each hike, with weather warnings when available.",
  date: "2026-12",
  period: "September 2026 – December 2026",    
  featured: true,    
  teamProject: true,
  imageSrc: carHms,
  images: [carHms, carHmsHikeMap, carHmsHikes, carHmsGuestProfile],
  techStack: [ "Kotlin", "Spring Boot", "Angular", "Docker", "IntelliJ", "VS Code"],
  },
  {
  name: "room4u",
  tagline: "An E-Hotel Management Service",
  description: `Provides a web-based hotel management platform that allows customers to search and book available rooms across hotels in North America. It enables employees to manage bookings and handle walk-in rentals.`,
  date: "2026-04",         
  period: "January 2026 – April 2026",    
  featured: true,
  teamProject: true,  
  imageSrc: room4u,   
  images: [room4u, room4uEmployee, room4uCustomer, room4uRooms],
  techStack: ["PostgreSQL", "Java", "HTML/CSS", "Apache Maven & Tomcat", "IntelliJ", "Python"],
  githubUrl: "https://github.com/DBordeianu1/room4u",
  },
  {
  name: "StableMarriage",
  tagline: "A comparative implementation of the Stable Marriage problem across four programming paradigms",
  description: `Explores how language design shapes problem-solving approaches. The implementations use the Gale-Shapley and McVitie-Wilson algorithms.`,
  date: "2026-03",         
  period: "January 2026 – April 2026",    
  featured: false,  
  teamProject: true,
  techStack: ["Java", "Go", "Scheme", "Prolog"],
  githubUrl: "https://github.com/DBordeianu1/StableMarriageProblem",
  },
  {
  name: "Online Management Tutoring System",
  tagline: "An Online Tutoring Appointment Management System (OTAMS)",
  description: `Supports three user-roles: Student, Tutor, and Administrator, each with distinct permissions and views, requiring role-based access control and real-time data synchronization across users.`,
  date: "2025-12",         
  period: "September 2025 – December 2025",    
  featured: false,    
  teamProject: true,
  techStack: [ "Java", "Firebase (Auth & Realtime DB)", "XML", "Git"],
  githubUrl: "https://github.com/uOttawaSEG/project-group-4",
  },
  {
  name: "simpleChat",
  tagline: "A chat application, which uses the OCSF Java Framework",
  description: `Implements real-time message broadcasting and command-based control for both client and server consoles.`,
  date: "2025-11",         
  period: "November 2025",    
  featured: false,  
  techStack: ["Java", "OCSF", "Socket Programming", "Multi-threading"],
  githubUrl: "https://github.com/DBordeianu1/simpleChat",
  },
   {
  name: "Data Path Unit Design (Hardware)",
  tagline: "A 4-bit data path unit integrating an Arithmetic Logic Unit (ALU) and a status register circuit",
  description: `Performs arithmetic and logic operations, verified through waveform simulation/analysis and on an Altera DE2-115 FPGA.`,
  date: "2025-10",         
  period: "October 2025 – November 2025",    
  featured: false,  
  teamProject: true,
  techStack: ["Quartus II", "FPGA"],
  },
];
