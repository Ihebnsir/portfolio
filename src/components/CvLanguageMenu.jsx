import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaChevronDown, FaDownload } from 'react-icons/fa6';
import { cvOptions } from '../data/profile';

function CvLanguageMenu({ buttonClassName, showDownloadIcon = false, onOptionSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);
  const [position, setPosition] = useState(null);
  const buttonId = `${menuId}-button`;

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return;
    }

    const buttonRect = buttonRef.current?.getBoundingClientRect();
    const menuRect = menuRef.current?.getBoundingClientRect();
    if (!buttonRect || !menuRect) return;

    const edge = 8;
    const gap = 8;
    const left = Math.max(
      edge,
      Math.min(buttonRect.right - menuRect.width, window.innerWidth - menuRect.width - edge),
    );
    const below = buttonRect.bottom + gap;
    const top = below + menuRect.height <= window.innerHeight - edge
      ? below
      : Math.max(edge, buttonRect.top - menuRect.height - gap);

    setPosition({ top, left });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    optionRefs.current[0]?.focus();
    const closeOnOutsidePointer = (event) => {
      if (!containerRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) {
        closeMenu();
      }
    };
    const closeOnViewportChange = () => closeMenu();

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    window.addEventListener('scroll', closeOnViewportChange, true);
    window.addEventListener('resize', closeOnViewportChange);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      window.removeEventListener('scroll', closeOnViewportChange, true);
      window.removeEventListener('resize', closeOnViewportChange);
    };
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
    <>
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
      </div>
      {createPortal(
        <div
          id={menuId}
          ref={menuRef}
          className="cv-language-menu__panel"
          role="menu"
          aria-label="Choose a CV language"
          aria-hidden={!isOpen}
          inert={!isOpen}
          data-open={isOpen}
          style={{
            top: `${position?.top ?? 0}px`,
            left: `${position?.left ?? 0}px`,
          }}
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
        </div>,
        document.body,
      )}
    </>
  );
}

export default CvLanguageMenu;
