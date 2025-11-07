import React from 'react';
import { FiMessageSquare, FiCalendar, FiArrowUp } from 'react-icons/fi'; // Imported FiArrowUp
import './QuickActionsFooter.css';

const QuickActionsFooter = () => {
  return (
    <div className="quick-actions-footer">
      <div className="quick-actions-container">
        
        {/* Left Action: Ask a Question */}
        <a href="/#" className="quick-action quick-action--ask">
          <FiMessageSquare size={18} className="quick-action__icon" />
          
          <div className="quick-action__text-group"> {/* New wrapper for text/placeholder/arrow */}
            <div className="quick-action__dog-text">
              <span className="quick-action__text">Ask a Question</span>
              <span className="quick-action__placeholder">"Where can I charge?"</span>
            </div>
            
            {/* Added transparent arrow icon here */}
            <div className="quick-action__arrow-icon">
              <FiArrowUp size={18} />
            </div>
          </div>
        </a>

        {/* Right Action: Schedule a Drive Today */}
        <a href="/#" className="quick-action quick-action--schedule">
          <FiCalendar size={18} className="quick-action__icon quick-action__icon--blue" />
          <span className="quick-action__text">Schedule a Drive Today</span>
        </a>

      </div>
    </div>
  );
};

export default QuickActionsFooter;