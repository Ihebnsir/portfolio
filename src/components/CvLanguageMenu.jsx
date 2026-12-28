import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { FaChevronDown, FaDownload } from 'react-icons/fa6';
import { cvOptions } from '../data/profile';

function CvLanguageMenu({ buttonClassName, showDownloadIcon = false, onOptionSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);
  const buttonId = `${menuId}-button`;

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    optionRefs.current[0]?.focus();
    const closeOnOutsidePointer = (event) => {
      if (!containerRef.current?.contains(event.target)) closeMenu();
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [closeMenu, isOpen]);

  const handleMenuKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key === 'Tab') {
      closeMenu(false);
      return;
    }

    const currentIndex = optionRefs.current.indexOf(document.activeElement);
    let nextIndex;
    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % cvOptions.length;
    if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + cvOptions.length) % cvOptions.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = cvOptions.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      optionRefs.current[nextIndex]?.focus();
    }
  };

  const handleTriggerKeyDown = (event) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      setIsOpen(true);
    }
  };

  const handleOptionSelect = () => {
    closeMenu();
    onOptionSelect?.();
  };

  return (
    <div className="cv-language-menu" ref={containerRef}>
      <button
        id={buttonId}
        ref={buttonRef}
        className={buttonClassName}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
        onKeyDown={handleTriggerKeyDown}
      >
        {showDownloadIcon && <FaDownload aria-hidden="true" />}
        Download CV
        <FaChevronDown className="cv-language-menu__chevron" aria-hidden="true" />
      </button>
      <div
        id={menuId}
        className="cv-language-menu__panel"
        role="menu"
        aria-label="Choose a CV language"
        aria-hidden={!isOpen}
        inert={!isOpen}
        data-open={isOpen}
        onKeyDown={handleMenuKeyDown}
      >
        {cvOptions.map((option, index) => (
          <a
            key={option.language}
            ref={(element) => { optionRefs.current[index] = element; }}
            className="cv-language-menu__option"
            role="menuitem"
            tabIndex={isOpen ? 0 : -1}
            href={option.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOptionSelect}
          >
            {option.label}
            <span className="visually-hidden"> CV PDF, opens in a new tab</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default CvLanguageMenu;
