import { useEffect, useRef } from 'react';
import { telemetry } from '@/lib/telemetry';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(ScrollTrigger, Draggable);

interface MenuCard {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconPath?: string;
  animationType?: string;
  action: () => void;
  disabled?: boolean;
  variant: 'primary' | 'secondary' | 'ghost';
}

interface MenuCarouselProps {
  cards: MenuCard[];
  className?: string;
}

export const MenuCarousel: React.FC<MenuCarouselProps> = ({ cards, className = '' }) => {
  const galleryRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current || !galleryRef.current) return;

    // Set initial state - EXACT from template
    gsap.set(cardsRef.current.children, { xPercent: 400, opacity: 0, scale: 0 });

    const spacing = 0.1;
    const snapTime = gsap.utils.snap(spacing);
    const cardElements = gsap.utils.toArray(cardsRef.current.children);
    let iteration = 0; // Declare iteration at the top

    // Animation function - EXACT from template
    const animateFunc = (element: any) => {
      const tl = gsap.timeline();
      tl.fromTo(element, 
        { scale: 0, opacity: 0 }, 
        { scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false }
      )
      .fromTo(element, 
        { xPercent: 400 }, 
        { xPercent: -400, duration: 1, ease: "none", immediateRender: false }, 
        0
      );
      return tl;
    };

    // Build seamless loop - EXACT from template
    const buildSeamlessLoop = (items: any[], spacing: number, animateFunc: any) => {
      const overlap = Math.ceil(1 / spacing);
      const startTime = items.length * spacing + 0.5;
      const loopTime = (items.length + overlap) * spacing + 1;
      const rawSequence = gsap.timeline({ paused: true });
      const seamlessLoop = gsap.timeline({
        paused: true,
        repeat: -1,
        onRepeat() {
          this._time === this._dur && (this._tTime += this._dur - 0.01);
        }
      });

      const l = items.length + overlap * 2;
      let time, i, index;

      for (i = 0; i < l; i++) {
        index = i % items.length;
        time = i * spacing;
        rawSequence.add(animateFunc(items[index]), time);
        i <= items.length && seamlessLoop.add("label" + i, time);
      }

      rawSequence.time(startTime);
      seamlessLoop.to(rawSequence, {
        time: loopTime,
        duration: loopTime - startTime,
        ease: "none"
      }).fromTo(rawSequence, 
        { time: overlap * spacing + 1 }, 
        { time: startTime, duration: startTime - (overlap * spacing + 1), immediateRender: false, ease: "none" }
      );

      return seamlessLoop;
    };

    const seamlessLoop = buildSeamlessLoop(cardElements, spacing, animateFunc);
    const playhead = { offset: 0 };
    const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration());
    const scrub = gsap.to(playhead, {
      offset: 0,
      onUpdate() {
        seamlessLoop.time(wrapTime(playhead.offset));
      },
      duration: 0.5,
      ease: "power3",
      paused: true
    });

    const trigger = ScrollTrigger.create({
      start: 0,
      onUpdate(self) {
        let scroll = self.scroll();
        if (scroll > self.end - 1) {
          wrap(1, 2);
        } else if (scroll < 1 && self.direction < 0) {
          wrap(-1, self.end - 2);
        } else {
          scrub.vars.offset = (iteration + self.progress) * seamlessLoop.duration();
          scrub.invalidate().restart();
        }
      },
      end: "+=3000",
      pin: galleryRef.current
    });

    const progressToScroll = (progress: number) => 
      gsap.utils.clamp(1, trigger.end - 1, gsap.utils.wrap(0, 1, progress) * trigger.end);

    const wrap = (iterationDelta: number, scrollTo: number) => {
      iteration += iterationDelta;
      trigger.scroll(scrollTo);
      trigger.update();
    };

    const scrollToOffset = (offset: number) => {
      const snappedTime = snapTime(offset);
      const progress = (snappedTime - seamlessLoop.duration() * iteration) / seamlessLoop.duration();
      const scroll = progressToScroll(progress);
      if (progress >= 1 || progress < 0) {
        return wrap(Math.floor(progress), scroll);
      }
      trigger.scroll(scroll);
    };

    // Navigation handlers - EXACT from template
    const nextHandler = () => scrollToOffset(scrub.vars.offset + spacing);
    const prevHandler = () => scrollToOffset(scrub.vars.offset - spacing);

    const nextBtn = galleryRef.current?.querySelector('.next');
    const prevBtn = galleryRef.current?.querySelector('.prev');
    
    if (nextBtn) nextBtn.addEventListener('click', nextHandler);
    if (prevBtn) prevBtn.addEventListener('click', prevHandler);

    // Draggable setup - EXACT from template
    if (dragProxyRef.current && cardsRef.current) {
      Draggable.create(dragProxyRef.current, {
        type: "x",
        trigger: cardsRef.current,
        onPress() {
          this.startOffset = scrub.vars.offset;
        },
        onDrag() {
          scrub.vars.offset = this.startOffset + (this.startX - this.x) * 0.001;
          scrub.invalidate().restart();
        },
        onDragEnd() {
          scrollToOffset(scrub.vars.offset);
        }
      });
    }

    // Scroll end listener - EXACT from template
    const scrollEndHandler = () => scrollToOffset(scrub.vars.offset);
    ScrollTrigger.addEventListener("scrollEnd", scrollEndHandler);

    return () => {
      if (nextBtn) nextBtn.removeEventListener('click', nextHandler);
      if (prevBtn) prevBtn.removeEventListener('click', prevHandler);
      ScrollTrigger.removeEventListener("scrollEnd", scrollEndHandler);
      trigger.kill();
    };
  }, [cards]);

  return (
    <div className={`gallery ${className}`} ref={galleryRef} style={{ position: 'relative', width: '100%', height: '100vh' }}>
      <ul className="cards" ref={cardsRef} style={{ position: 'absolute', width: '14rem', height: '18rem', top: '40%', left: '50%', transform: 'translate(-50%, -50%)' }}>
        {cards.map((card, index) => (
          <li
            key={card.id}
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              width: '14rem',
              aspectRatio: '9/16',
              textAlign: 'center',
              lineHeight: '18rem',
              fontSize: '2rem',
              position: 'absolute',
              backgroundImage: card.iconPath ? `url(${card.iconPath})` : 'none',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              top: 0,
              left: 0,
              borderRadius: '0.8rem',
              cursor: 'pointer',
              backgroundColor: '#333',
              border: '2px solid #555'
            }}
            onClick={() => {
              if (!card.disabled) {
                telemetry.menuClick(card.id);
                card.action();
              }
            }}
          >
            {/* Card Content Overlay */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '1rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <img 
                  src={card.iconPath || card.icon} 
                  alt={card.title}
                  style={{ width: '3rem', height: '3rem', objectFit: 'contain' }}
                />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'white' }}>
                {card.title}
              </h3>
              <p style={{ fontSize: '0.875rem', opacity: 0.8, color: 'white' }}>
                {card.subtitle}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="actions" style={{ position: 'absolute', bottom: '25px', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <button className="prev" style={{ background: '#333', color: '#fff', border: '1px solid #555', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.3s ease' }}>Prev</button>
        <button className="next" style={{ background: '#333', color: '#fff', border: '1px solid #555', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.3s ease' }}>Next</button>
      </div>
      <div className="drag-proxy" ref={dragProxyRef} style={{ visibility: 'hidden', position: 'absolute' }} />
    </div>
  );
};