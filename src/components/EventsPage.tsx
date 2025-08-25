import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Sparkles, Calendar as CalendarIcon } from 'lucide-react';
import Calendar from './Calendar';
import EventModal from './EventModal';

interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  creator: string;
  location: string;
  description: string;
  category: string;
  attendees: number;
  featured: boolean;
  image?: string;
  house:  'Faerie'| 'Phoenix' | 'Thunderbird' | 'Unicorn';
  link?: string;
}

const sampleEvents: Event[] = [
  {
    id: 1,
    name: "FPT Coding Marathon 2024",
    date: "2024-02-15",
    time: "09:00 AM",
    creator: "FPT Programming Club",
    location: "FPT HCM Campus - Lab 501",
    description: "24-hour coding competition with amazing prizes and networking opportunities. Join developers from across Vietnam to compete in various programming challenges, learn new technologies, and build innovative solutions. This event features multiple tracks including web development, mobile apps, AI/ML, and blockchain development.",
    category: "Competition",
    attendees: 150,
    featured: true,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Phoenix",
    link: "https://coding-marathon.fpt.edu.vn"
  },
  {
    id: 2,
    name: "AI & Machine Learning Workshop",
    date: "2024-02-20",
    time: "02:00 PM",
    creator: "Dr. Nguyen Van A",
    location: "FPT HN Campus - Auditorium",
    description: "Learn the fundamentals of AI and build your first ML model. This hands-on workshop covers neural networks, deep learning, and practical applications in modern software development. Participants will work with popular frameworks like TensorFlow and PyTorch.",
    category: "Workshop",
    attendees: 80,
    featured: false,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Faerie",
    link: "https://ai-workshop.fpt.edu.vn"
  },
  {
    id: 3,
    name: "FPT Career Fair Spring 2024",
    date: "2024-02-25",
    time: "08:00 AM",
    creator: "FPT Career Center",
    location: "FPT Main Hall",
    description: "Meet top tech companies and land your dream internship. Over 50 companies will be present, offering internships, full-time positions, and networking opportunities for students. Featured companies include VNG, FPT Software, Shopee, and many international startups.",
    category: "Career",
    attendees: 500,
    featured: true,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Unicorn",
    link: "https://career-fair.fpt.edu.vn"
  },
  {
    id: 4,
    name: "Game Development Bootcamp",
    date: "2024-02-28",
    time: "10:00 AM",
    creator: "FPT Game Studio",
    location: "FPT DN Campus - Studio A",
    description: "Create your first indie game in just one weekend. Learn Unity, game design principles, and team collaboration while building a complete playable game from scratch. Expert mentors from the gaming industry will guide you through the process.",
    category: "Bootcamp",
    attendees: 45,
    featured: false,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Thunderbird",
    link: "https://game-bootcamp.fpt.edu.vn"
  },
  {
    id: 5,
    name: "Startup Pitch Competition",
    date: "2024-03-05",
    time: "06:00 PM",
    creator: "FPT Innovation Hub",
    location: "FPT CT Campus - Innovation Center",
    description: "Present your startup idea and win funding opportunities. Pitch to investors, get mentorship from successful entrepreneurs, and compete for cash prizes and incubation support. Winners receive up to $10,000 in seed funding and 6 months of free office space.",
    category: "Competition",
    attendees: 120,
    featured: true,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Phoenix",
    link: "https://startup-pitch.fpt.edu.vn"
  },
  {
    id: 6,
    name: "Mobile App Design Challenge",
    date: "2024-03-10",
    time: "01:00 PM",
    creator: "FPT Design Club",
    location: "FPT HCM Campus - Design Lab",
    description: "Design the next big mobile app with industry mentors. Work in teams to create innovative mobile solutions, get feedback from professional designers, and learn modern UI/UX principles. Focus on accessibility, user experience, and design systems.",
    category: "Challenge",
    attendees: 75,
    featured: false,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Faerie",
    link: "https://design-challenge.fpt.edu.vn"
  },
  {
    id: 7,
    name: "Blockchain & Web3 Summit",
    date: "2024-03-15",
    time: "09:00 AM",
    creator: "FPT Blockchain Society",
    location: "FPT HN Campus - Conference Hall",
    description: "Explore the future of decentralized technology. Learn about smart contracts, DeFi, NFTs, and blockchain development from industry experts and pioneers. Hands-on workshops with Ethereum, Solana, and other popular blockchain platforms.",
    category: "Workshop",
    attendees: 200,
    featured: true,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Unicorn",
    link: "https://blockchain-summit.fpt.edu.vn"
  },
  {
    id: 8,
    name: "Cybersecurity Workshop",
    date: "2024-04-12",
    time: "02:00 PM",
    creator: "FPT Security Lab",
    location: "FPT HCM Campus - Security Lab",
    description: "Learn ethical hacking and cybersecurity fundamentals. Hands-on training in penetration testing, vulnerability assessment, and security best practices. Cover topics like network security, web application security, and incident response.",
    category: "Workshop",
    attendees: 60,
    featured: false,
    image: "https://cdn.builder.io/api/v1/image/assets%2Fe0358e2e46ef4ceeb1ddc6c7f790c7f9%2F7d5f2b3e3afd4b24ac3ffe91f9e6cd6b?format=webp&width=400",
    house: "Thunderbird",
    link: "https://cybersecurity-workshop.fpt.edu.vn"
  },
  // Adding same-day events to demonstrate multiple dots
  {
    id: 9,
    name: "Phoenix House Meeting",
    date: "2024-02-15",
    time: "07:00 PM",
    creator: "Phoenix House Council",
    location: "FPT HCM Campus - Phoenix Hall",
    description: "Monthly house meeting for Phoenix members to discuss upcoming activities and initiatives.",
    category: "Meeting",
    attendees: 50,
    featured: false,
    house: "Phoenix",
    link: "https://phoenix-house.fpt.edu.vn"
  },
  {
    id: 10,
    name: "Faerie Art Exhibition",
    date: "2024-03-10",
    time: "06:00 PM",
    creator: "Faerie House Arts Committee",
    location: "FPT HCM Campus - Gallery",
    description: "Showcase of student artwork and creative projects from Faerie House members.",
    category: "Exhibition",
    attendees: 80,
    featured: false,
    house: "Faerie",
    link: "https://faerie-arts.fpt.edu.vn"
  }
];

const EventsPage: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedEvents, setSelectedEvents] = useState<Event[]>([]);

  useEffect(() => {
    // Header animations with enhanced effects
    if (headerRef.current && titleRef.current && subtitleRef.current) {
      const tl = gsap.timeline();
      
      tl.fromTo(headerRef.current,
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      )
      .fromTo(titleRef.current,
        { scale: 0.8, opacity: 0, rotationX: -90 },
        { scale: 1, opacity: 1, rotationX: 0, duration: 1.2, ease: "elastic.out(1, 0.5)" },
        "-=0.5"
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 20, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power2.out" },
        "-=0.3"
      );
    }
  }, []);

  const handleDateClick = (date: string, events: Event[]) => {
    setSelectedDate(date);
    setSelectedEvents(events);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDate('');
    setSelectedEvents([]);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div ref={headerRef} className="relative overflow-hidden">
        <div className="fpt-gradient">
          <div className="absolute inset-0 bg-pattern-dots opacity-20"></div>
          <div className="relative z-10 text-center py-16 px-4">
            <motion.div
              className="flex items-center justify-center gap-3 mb-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <CalendarIcon className="text-orange-400" size={32} />
              <Sparkles className="text-yellow-400" size={24} />
            </motion.div>
            
            <motion.h1 
              ref={titleRef}
              className="pixel-font text-3xl md:text-5xl text-white text-shadow-pixel mb-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.2,
                type: "spring",
                stiffness: 100
              }}
            >
              FPT EVENTS
            </motion.h1>
            
            <motion.p 
              ref={subtitleRef}
              className="pixel-font text-sm md:text-base text-orange-200 text-shadow-pixel mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              DISCOVER • LEARN • CONNECT
            </motion.p>

            <motion.div
              className="flex justify-center space-x-4 text-xs text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="flex items-center gap-2 bg-black bg-opacity-30 px-3 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>LIVE EVENTS</span>
              </div>
              <div className="flex items-center gap-2 bg-black bg-opacity-30 px-3 py-2 rounded-full">
                <span>{sampleEvents.length} EVENTS TOTAL</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="py-12 bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <Calendar 
            events={sampleEvents} 
            onDateClick={handleDateClick}
          />
        </motion.div>
      </div>

      {/* Event Modal */}
      <EventModal
        isOpen={modalOpen}
        events={selectedEvents}
        date={selectedDate}
        onClose={closeModal}
      />

      {/* Footer */}
      <footer className="bg-gray-800 border-t-2 border-gray-700 py-8 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2 }}
        >
          <div className="pixel-font text-sm text-orange-400 mb-2">
            FPT UNIVERSITY EVENTS PLATFORM
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-400">
            <div className="space-y-1">
              <div className="text-white font-bold">CONNECT</div>
              <div>events@fpt.edu.vn</div>
              <div>+84 123 456 789</div>
            </div>
            <div className="space-y-1">
              <div className="text-white font-bold">FOLLOW US</div>
              <div>@FPTEvents</div>
              <div>facebook.com/fptevents</div>
            </div>
            <div className="space-y-1">
              <div className="text-white font-bold">CAMPUS</div>
              <div>Ho Chi Minh City</div>
              <div>Hanoi • Da Nang • Can Tho</div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-700 text-xs text-gray-500">
            © 2024 FPT Events Platform. Made with ❤️ for FPT University students.
          </div>
        </motion.div>
      </footer>
    </div>
  );
};

export default EventsPage;
