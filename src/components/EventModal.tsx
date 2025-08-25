import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { X, Calendar, User, MapPin, Clock, Star, ExternalLink, Home } from 'lucide-react';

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
  house: 'Phoenix' | 'Faerie' | 'Unicorn' | 'Thunderbird';
  link?: string;
}

interface EventModalProps {
  isOpen: boolean;
  events: Event[];
  date: string;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ isOpen, events, date, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Fix background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // Prevent layout shift
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0px';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0px';
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.fromTo(modalRef.current.children,
        { opacity: 0, y: 50, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }
      );
    }
  }, [isOpen]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    });
  };

  const houseColors = {
    Phoenix: 'bg-gradient-to-r from-red-600 to-red-500',
    Faerie: 'bg-gradient-to-r from-purple-600 to-purple-500',
    Unicorn: 'bg-gradient-to-r from-blue-600 to-blue-500',
    Thunderbird: 'bg-gradient-to-r from-yellow-600 to-yellow-500'
  };

  const categoryColors = {
    Competition: 'bg-gradient-to-r from-red-600 to-red-500',
    Workshop: 'bg-gradient-to-r from-blue-600 to-blue-500',
    Career: 'bg-gradient-to-r from-green-600 to-green-500',
    Bootcamp: 'bg-gradient-to-r from-purple-600 to-purple-500',
    Challenge: 'bg-gradient-to-r from-pink-600 to-pink-500',
    Meeting: 'bg-gradient-to-r from-gray-600 to-gray-500',
    Exhibition: 'bg-gradient-to-r from-indigo-600 to-indigo-500'
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 modal-backdrop flex items-center justify-center p-4 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          ref={modalRef}
          className="modern-pixel-card bg-gray-900 max-w-5xl w-full max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="fpt-gradient-accent p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-pattern-dots opacity-20"></div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10 modern-pixel-btn bg-black bg-opacity-50 p-2"
            >
              <X size={20} />
            </button>
            
            <div className="text-center relative z-10">
              <motion.div
                className="flex items-center justify-center gap-2 mb-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Calendar className="text-white" size={24} />
                <h2 className="pixel-font text-lg text-white text-shadow-pixel">
                  EVENTS
                </h2>
              </motion.div>
              <motion.p 
                className="pixel-font text-sm text-white text-shadow-pixel"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {formatDate(date)}
              </motion.p>
              <motion.div
                className="mt-2 text-xs text-white bg-black bg-opacity-30 px-3 py-1 rounded-full inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                {events.length} event{events.length !== 1 ? 's' : ''} found
              </motion.div>
            </div>
          </div>

          {/* Events List */}
          <div className="p-6 space-y-6 bg-gray-900">
            {events.map((event, index) => (
              <motion.article
                key={event.id}
                className="modern-pixel-card bg-gray-800 p-6 relative overflow-hidden"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {/* Featured Badge */}
                {event.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="event-tag bg-gradient-to-r from-yellow-500 to-yellow-400 text-black flex items-center gap-1 glow-yellow">
                      <Star size={12} className="fill-current" />
                      <span className="text-xs font-bold">FEATURED</span>
                    </div>
                  </div>
                )}

                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Event Image */}
                  {event.image && (
                    <div className="lg:w-1/3">
                      <div className="modern-pixel-border overflow-hidden">
                        <img
                          src={event.image}
                          alt={event.name}
                          className="w-full h-48 lg:h-full object-cover transition-transform duration-300 hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}

                  {/* Event Details */}
                  <div className={`${event.image ? 'lg:w-2/3' : 'w-full'} space-y-4`}>
                    {/* Category, House & Title */}
                    <div className="space-y-3">
                      <div className="flex gap-2 flex-wrap">
                        <div className={`event-tag inline-block ${categoryColors[event.category as keyof typeof categoryColors]} text-white text-xs`}>
                          {event.category}
                        </div>
                        <div className={`event-tag inline-block ${houseColors[event.house]} text-white text-xs flex items-center gap-1`}>
                          <Home size={10} />
                          {event.house} House
                        </div>
                      </div>

                      <h3 className="pixel-font text-lg text-white leading-relaxed">
                        {event.name}
                      </h3>
                    </div>

                    {/* Description */}
                    <div className="prose prose-sm prose-invert">
                      <p className="text-gray-300 leading-relaxed text-sm">
                        {event.description}
                      </p>
                    </div>

                    {/* Event Meta Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div className="flex items-center gap-3 text-sm bg-gray-700 bg-opacity-50 p-3 rounded-lg modern-pixel-border">
                        <Clock size={16} className="text-orange-400 flex-shrink-0" />
                        <div>
                          <div className="text-gray-400 text-xs">Time</div>
                          <div className="text-white">{event.time}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm bg-gray-700 bg-opacity-50 p-3 rounded-lg modern-pixel-border">
                        <User size={16} className="text-blue-400 flex-shrink-0" />
                        <div>
                          <div className="text-gray-400 text-xs">Organizer</div>
                          <div className="text-white">{event.creator}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm bg-gray-700 bg-opacity-50 p-3 rounded-lg modern-pixel-border">
                        <MapPin size={16} className="text-green-400 flex-shrink-0" />
                        <div>
                          <div className="text-gray-400 text-xs">Location</div>
                          <div className="text-white">{event.location}</div>
                        </div>
                      </div>
                    </div>

                    {/* Details Button */}
                    {event.link && (
                      <div className="pt-4">
                        <button
                          onClick={() => window.open(event.link, '_blank')}
                          className="modern-pixel-btn bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white px-4 py-3 flex items-center justify-center gap-2 w-full sm:w-auto glow-orange"
                        >
                          <ExternalLink size={14} />
                          <span className="text-xs">VIEW DETAILS</span>
                        </button>
                      </div>
                    )}

                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t-2 border-gray-700 bg-gray-800 p-4 text-center">
            <div className="pixel-font text-xs text-gray-400 space-y-1">
              <p>FPT UNIVERSITY EVENTS PLATFORM</p>
              <p className="text-orange-400">DISCOVER • LEARN • CONNECT</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EventModal;
