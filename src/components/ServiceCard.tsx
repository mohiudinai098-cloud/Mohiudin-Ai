import React from 'react';
import { Scissors, Sparkles, Thermometer, UserCheck, Baby, Palette } from 'lucide-react';
import { Service } from '../types';
import { motion } from 'motion/react';

const iconMap = {
  Scissors: Scissors,
  Sparkles: Sparkles,
  Thermometer: Thermometer,
  UserCheck: UserCheck,
  Baby: Baby,
  Palette: Palette,
};

interface ServiceCardProps {
  service: Service;
  onSelectBook: (serviceId: string) => void;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelectBook, index }) => {
  const IconComponent = iconMap[service.iconName] || Scissors;

  return (
    <motion.div 
      id={`service-card-${service.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="bg-white border-2 border-gray-100 rounded-lg p-6 md:p-8 shadow-sm hover:border-black hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
    >
      <div>
        <div className="w-12 h-12 bg-primary/5 text-primary rounded border border-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="text-lg font-serif font-extrabold uppercase tracking-tight text-primary leading-snug transition-colors">
            {service.name}
          </h3>
          <span className="text-xl font-black text-accent font-mono block whitespace-nowrap">
            ${service.price}
          </span>
        </div>
        <p className="text-gray-500 font-sans text-xs md:text-sm leading-relaxed mb-6">
          {service.description}
        </p>
      </div>
      <div className="pt-4 border-t border-slate-100 flex justify-end">
        <button
          id={`book-btn-${service.id}`}
          onClick={() => onSelectBook(service.id)}
          className="text-xs font-black uppercase tracking-widest text-primary hover:text-[#8E8E93] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          Book Now
          <span className="font-bold transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </motion.div>
  );
};
