import React from 'react';

export const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] group">
      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs font-medium py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 shadow-lg whitespace-nowrap">
        Chat with us on WhatsApp
      </span>
      {/* WhatsApp Button */}
      <a
        id="whatsapp-float"
        href="https://wa.me/15550000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl active:scale-95 transition-all duration-300 animate-bounce cursor-pointer"
        style={{ animationDuration: '3s' }}
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-7 h-7 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.908.533 3.7 1.467 5.253L2 22l4.88-.1.353-.2A9.914 9.914 0 0012 22.004c5.523 0 10-4.48 10-10.004S17.527 2 12.004 2zm0 18.286c-1.68 0-3.303-.43-4.733-1.246l-.34-.193-2.91.06.064-2.825-.213-.32a8.214 8.214 0 01-1.12-4.103c0-4.562 3.714-8.283 8.293-8.283s8.293 3.721 8.293 8.283c0 4.568-3.713 8.287-8.293 8.287zM16.14 13.91c-.227-.113-1.348-.665-1.55-.742-.2-.075-.353-.112-.5.113-.147.227-.582.743-.715.89-.133.15-.264.167-.492.052-.227-.113-.96-.353-1.83-1.13-.674-.6-1.13-1.34-1.26-1.567-.133-.227-.014-.35.1-.462.1-.1.227-.267.34-.4.113-.133.15-.227.227-.378.076-.152.038-.284-.019-.397-.056-.113-.5-.113-.665-.5-.166-.4-.366-.554-.5-.554-.112 0-.244-.012-.376-.012s-.347.052-.527.247c-.18.196-.693.682-.693 1.66s.715 1.921.812 2.053c.1.132 1.406 2.152 3.411 3.018.477.206.85.33 1.14.423.476.151.91.13 1.252.08.384-.057 1.348-.55 1.536-1.082.188-.532.188-.992.132-1.082-.057-.091-.207-.15-.436-.263z" />
        </svg>
      </a>
    </div>
  );
};
