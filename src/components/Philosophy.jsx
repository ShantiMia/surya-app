import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Philosophy.css';

// Sun SVG icon -- recoloured to gold via fill prop
const SunIcon = ({ color = '#d4af37', size = 24 }) => (
  <svg
    fill={color}
    width={size}
    height={size}
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M8.031 16.5c0 4.143 3.358 7.5 7.5 7.5s7.5-3.357 7.5-7.5-3.357-7.5-7.5-7.5c-4.142 0-7.5 3.357-7.5 7.5zM15.531 3.75l-2.109 4.219h4.219l-2.11-4.219zM24.543 7.457l-4.475 1.491 2.982 2.983 1.493-4.474zM10.994 8.948l-4.474-1.491 1.491 4.475 2.983-2.984zM6.969 14.359l-4.219 2.11 4.219 2.109v-4.219zM24.031 18.641l4.219-2.109-4.219-2.109v4.218zM15.531 29.25l2.109-4.219h-4.219l2.11 4.219zM20.068 24.052l4.475 1.491-1.492-4.475-2.983 2.984zM6.52 25.543l4.475-1.491-2.983-2.983-1.492 4.474z" />
  </svg>
);

const Philosophy = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState('how-to-use');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const contentRef = useRef(null);

  // Update sun position on scroll
  const handleScroll = useCallback(() => {
    const el = contentRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) {
      setIsScrollable(false);
      return;
    }
    setIsScrollable(true);
    setScrollProgress(el.scrollTop / scrollable);
  }, []);

  // Check scrollability on mount and section change
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    setIsScrollable(scrollable > 10);
    setScrollProgress(0);
    el.scrollTop = 0;
  }, [activeSection]);

  const sections = [
    {
      id: 'how-to-use',
      title: 'How to Use This App',
      subtitle: 'A gentle orientation before you begin',
      content: [
        {
          type: 'text',
          text: 'Welcome. However you arrived here -- curious about yoga, drawn to Sanskrit, or simply looking for a more meaningful morning practice -- you are in the right place.'
        },
        {
          type: 'text',
          text: 'This app has four sections:'
        },
        {
          type: 'bullets',
          items: [
            { label: 'Illuminating Surya', detail: 'this page. A foundation for understanding why this practice is more than exercise. Read it once, return to it when you want to go deeper.' },
            { label: 'The Twelve Names', detail: "the heart of the app. Each of Surya's twelve names has its own card with etymology, meaning, a contemplation, and guidance for the corresponding pose." },
            { label: 'Surya Namaskar', detail: 'the physical practice. Use this when you are ready to move. Let the names you have studied become alive in the body.' },
            { label: 'Glossary', detail: 'Sanskrit and Vedantic terms, explained simply and warmly. Return here any time you meet an unfamiliar word.' },
          ]
        },
        {
          type: 'subheading',
          text: 'How to use the name cards'
        },
        {
          type: 'bullets',
          items: [
            { detail: 'Read the front of the card before practice -- let the essence land' },
            { detail: 'Flip to the back and spend a few moments with the etymology and meaning' },
            { detail: 'Choose one contemplation question to carry into your practice -- just one' },
            { detail: 'Set the sankalpa before you begin, then let it go and simply move' },
            { detail: "You don't need to understand everything. Let what resonates, resonate." },
          ]
        },
        {
          type: 'closing',
          text: 'There is no right way to use this app. The only wrong way is to rush.'
        }
      ]
    },
    {
      id: 'question',
      title: 'A Question to Begin',
      subtitle: 'The inquiry at the heart of this practice',
      content: [
        {
          type: 'sanskrit',
          text: 'By what light does the sun shine?'
        },
        {
          type: 'text',
          text: 'This question, from the ancient Katha Upanisad, is not a riddle. It is an invitation -- to look not at the light, but at the awareness in which the light appears. To turn, gently, from the seen toward the seer.'
        },
        {
          type: 'text',
          text: 'This is the journey Surya Namaskar has always been pointing toward.'
        },
        {
          type: 'verse',
          devanagari: 'येन सर्वम् इदम् भाति तत् ब्रह्म इति अवधारयेत्',
          transliteration: 'yena sarvam idam bhati tat brahma iti avadharayet',
          translation: '"That by which all this shines -- understand clearly, that is Brahman."',
          source: 'Atma Bodha'
        },
        {
          type: 'text',
          text: 'The sun illumines objects. But does it illumine Brahman? No -- because Brahman is that by which the sun is what it is. This exploration is your journey to understand that light of which -- the awareness that allows you to know even the brilliant sun itself.'
        }
      ]
    },
    {
      id: 'why-sun',
      title: 'Why the Sun?',
      subtitle: 'The first form through which the formless is known',
      content: [
        {
          type: 'text',
          text: 'Every tradition that has ever looked honestly at the nature of reality has needed a form through which to approach the formless. A doorway. A symbol luminous enough to carry the weight of what it points to.'
        },
        {
          type: 'text',
          text: 'The sun is that doorway.'
        },
        {
          type: 'text',
          text: 'In the Vedic understanding of how the universe unfolds, the elements emerge in sequence from the unmanifest -- Space, Air, and then Fire. Fire is the first element to possess rupa -- visible form. This is why Surya holds a unique place: he is the most magnificent expression of Fire, the first moment the formless becomes seeable. Before the sun, there is only darkness. With the sun, there is a world.'
        },
        {
          type: 'text',
          text: 'This makes Surya not merely a star, but the first great symbol -- the place where the invisible announces itself as light. And light, in every tradition that has contemplated it deeply, is the closest thing in the visible world to Consciousness itself.'
        },
        {
          type: 'subheading',
          text: 'What makes Surya the ideal focus'
        },
        {
          type: 'bullets',
          items: [
            { label: 'Directly perceptible', detail: 'Unlike abstract concepts of the divine, Surya is undeniable -- a constant, daily presence. When Surya is absent, darkness prevails.' },
            { label: 'Source of all activity', detail: 'Plants grow, animals thrive, and our bodies derive energy -- all from this one source. Your food, your warmth, your very breath trace back to this light.' },
            { label: 'Bridge from form to formless', detail: 'The physical sun is the body (sariram). The name represents the indwelling intelligence (adhisthana). When you salute Surya, you are not worshipping a star -- you are bowing to the Consciousness that presides within it.' },
          ]
        }
      ]
    },
    {
      id: 'practice-as-offering',
      title: 'The Practice as Offering',
      subtitle: 'From exercise to yajna',
      content: [
        {
          type: 'text',
          text: 'When we move through Surya Namaskar without awareness, it is exercise. Valuable -- but limited.'
        },
        {
          type: 'text',
          text: 'When we consecrate each movement with a name, something shifts. The body becomes an offering. The breath becomes a prayer. What was physical effort becomes yajna -- a sacred act of giving yourself, consciously and completely, to something larger than the thoughts of your day.'
        },
        {
          type: 'text',
          text: 'Each posture is a kayikam karma -- a physical oblation. Each mantra is a vacikam karma -- a verbal one. Body and voice united in a single act of recognition.'
        },
        {
          type: 'text',
          text: 'This is not about being religious. It is about being awake -- wide awake, as the tradition says, to the blessing of life itself. The sun rises whether we notice or not. The practice is the act of noticing.'
        },
        {
          type: 'subheading',
          text: 'The practice and your body'
        },
        {
          type: 'text',
          text: "The connection between Surya and the body is not only symbolic. In the yogic understanding, the sun's energy directly contacts your physical body (annamaya-kosa) and invigorates your energy body (pranamaya-kosa) -- the subtle layer of vitality that animates you. Science confirms part of this through vitamin D synthesis, circadian rhythm regulation, and the measurable effects of morning light on the nervous system."
        },
        {
          type: 'text',
          text: 'When you practise in the early morning, you are not only stretching muscles. You are consciously receiving your daily charge. Your energy is not self-generated -- it is borrowed from the larger system. The practice makes this acknowledgement felt in the body, not just understood in the mind.'
        }
      ]
    },
    {
      id: 'twelve-names',
      title: 'The Twelve Names as Doorways',
      subtitle: 'Each name a facet of the one light',
      content: [
        {
          type: 'text',
          text: 'Each of the twelve names of Surya is not a synonym. Each one is a facet -- a different angle through which the same light refracts into meaning.'
        },
        {
          type: 'text',
          text: 'Mitra: the friendliness that holds all things in relationship. Ravi: the radiance that reveals all things clearly. And so on, through twelve distinct qualities, twelve doorways into the one.'
        },
        {
          type: 'text',
          text: 'When you chant a name and let its meaning move through you -- when Mitraya softens something in the chest, or Ravaye brings a little more honesty into the eyes -- you are performing upasana: a meditative dwelling, a training of the mind and heart to recognise a living principle within a natural phenomenon.'
        },
        {
          type: 'text',
          text: 'This is how the practice purifies. Not by suppressing what is restless, but by repeatedly, patiently, returning attention to what is radiant.'
        },
        {
          type: 'verse',
          translation: '"Among the luminous bodies, I am the sun."',
          source: 'Bhagavad Gita 10.21'
        },
        {
          type: 'text',
          text: 'Not that the sun is God in some distant, theological sense -- but that the very quality of luminosity you witness every morning is a concentrated, undeniable expression of the intelligence that runs through everything. Including you.'
        }
      ]
    },
    {
      id: 'stunning-reversal',
      title: 'The Stunning Reversal',
      subtitle: 'The light you are saluting is a reflection of the light you are',
      content: [
        {
          type: 'text',
          text: 'The sun bhati -- it shines by its own light. And yet the Mundaka Upanisad offers a reversal that stops the mind:'
        },
        {
          type: 'verse',
          devanagari: 'न तत्र सूर्यो भाति',
          transliteration: 'na tatra suryo bhati',
          translation: '"The sun does not shine there... all these shine after its shining."',
          source: 'Mundaka Upanisad'
        },
        {
          type: 'text',
          text: 'There is a light by which even the sun is seen. A prior awareness, never itself in darkness, by which all experience -- including the experience of sunlight -- is known. In Kashmir Saivism, this is the nature of prakasa: pure luminous Consciousness, the light that has never known darkness, by which all else is illuminated.'
        },
        {
          type: 'text',
          text: 'The outer sun is a pratibimba -- a reflection. Magnificent, life-giving, worthy of every salutation. But a reflection of something prior. The bimba -- the original -- is the awareness looking through your eyes right now.'
        },
        {
          type: 'text',
          text: 'When you chant Ravaye and feel warmth on your skin, the deepest contemplation available is this: "This physical light is perceived by me. I, the conscious perceiver, am therefore prior to it. I am the light that illumines the very experience of sunlight." You are using the worship of the outer light to remember your identity as the inner light of awareness.'
        }
      ]
    },
    {
      id: 'the-journey',
      title: 'The Journey This Practice Is',
      subtitle: 'From saluting the reflection to abiding as the source',
      content: [
        {
          type: 'text',
          text: 'This is why Surya Namaskar is a sadhana -- a path of practice -- and not merely a workout. It moves in four quiet steps:'
        },
        {
          type: 'numbered',
          items: [
            { label: 'Acknowledge', detail: "Feel the sun's warmth as something given freely, without condition. Notice that it rises for you today without asking anything in return. Let that land." },
            { label: 'Contemplate', detail: 'See how this one star drives the seasons, the ecosystems, the breath in your body. Let the scale of it open something in you.' },
            { label: 'Inquire', detail: 'Ask, gently: what is the awareness in me that knows all this? By what light do I perceive light?' },
            { label: 'Recognise', detail: 'The reflected awareness in your mind and the original Consciousness that illuminates the sun are not two different things.' },
          ]
        },
        {
          type: 'text',
          text: 'You begin by saluting the sun outside. But the practice is quietly, persistently, pointing somewhere else -- inward, to the recognition that the light you are saluting is a magnificent expression of the light you already are.'
        },
        {
          type: 'closing',
          text: 'The life-giving energy you bow to in the east is a reflection of the conscious life that you are. This is not a belief to adopt. It is a recognition to discover -- through practice, through presence, through the patient repetition of these twelve names, offered morning after morning into the sacred fire of awareness. The sun rises. You rise with it. And somewhere in that rising, the distance between the one saluting and the one being saluted quietly dissolves.'
        }
      ]
    },
    {
      id: 'in-plain-words',
      title: 'In Plain Words',
      subtitle: 'What this practice offers, at every level',
      content: [
        {
          type: 'text',
          text: 'Wherever you are on your path, this practice meets you there. Here is what it offers at each level:'
        },
        {
          type: 'level-card',
          level: 'For the body',
          items: [
            'A complete morning movement practice that wakes the spine, opens the chest, and activates the whole body',
            'Coordination of breath and movement that calms the nervous system',
            'Exposure to morning light that regulates circadian rhythm and supports energy throughout the day',
            'The physical heat generated becomes tapas -- a purifying inner fire',
          ]
        },
        {
          type: 'level-card',
          level: 'For the mind',
          items: [
            'Each name is a meditative anchor -- it closes the fifty open tabs and brings you to one point',
            'Chanting with movement trains single-pointed attention (ekagrata), one of the foundations of meditation',
            'The meanings of the names gradually purify the mind of reactive patterns (samskaras)',
            'Regular practice cultivates the inner quiet that makes deeper inquiry possible',
          ]
        },
        {
          type: 'level-card',
          level: 'For the heart',
          items: [
            'The names become a daily act of gratitude -- a recognition that life is given, not earned',
            'Each salutation trains the heart toward unconditional giving, the way the sun gives',
            'The practice softens the sense of separation -- between self and world, between the one bowing and the one bowed to',
            'It is a daily return to what is luminous in you, however the day began',
          ]
        },
        {
          type: 'level-card',
          level: 'For the one who is ready',
          items: [
            'The practice is a moving meditation on the fundamental truth of Vedanta: the light outside and the awareness inside are one',
            'Each name is a key to a specific facet of the infinite -- twelve doorways into the same recognition',
            'The purified mind, trained through upasana, becomes ready for the final inquiry: what am I?',
            'You are doing nothing less than reclaiming your identity as the light of all lights -- jyotir jyotih',
          ]
        },
        {
          type: 'closing',
          text: 'Om Tat Sat'
        }
      ]
    }
  ];

  const toggleSection = (id) => {
    setActiveSection(activeSection === id ? null : id);
  };

  const renderContent = (content) => {
    return content.map((block, idx) => {
      switch (block.type) {
        case 'text':
          return <p key={idx} className="phil-text">{block.text}</p>;

        case 'closing':
          return <p key={idx} className="phil-closing">{block.text}</p>;

        case 'subheading':
          return <h4 key={idx} className="phil-subheading">{block.text}</h4>;

        case 'sanskrit':
          return <p key={idx} className="phil-sanskrit-question">{block.text}</p>;

        case 'verse':
          return (
            <div key={idx} className="phil-verse">
              {block.devanagari && <p className="phil-devanagari">{block.devanagari}</p>}
              {block.transliteration && <p className="phil-transliteration">{block.transliteration}</p>}
              <p className="phil-translation">{block.translation}</p>
              <p className="phil-source">-- {block.source}</p>
            </div>
          );

        case 'bullets':
          return (
            <ul key={idx} className="phil-bullets">
              {block.items.map((item, i) => (
                <li key={i} className="phil-bullet-item">
                  {item.label && <span className="phil-bullet-label">{item.label}: </span>}
                  <span className="phil-bullet-detail">{item.detail}</span>
                </li>
              ))}
            </ul>
          );

        case 'numbered':
          return (
            <ol key={idx} className="phil-numbered">
              {block.items.map((item, i) => (
                <li key={i} className="phil-numbered-item">
                  <span className="phil-numbered-label">{item.label}</span>
                  <span className="phil-numbered-detail">{item.detail}</span>
                </li>
              ))}
            </ol>
          );

        case 'level-card':
          return (
            <div key={idx} className="phil-level-card">
              <h5 className="phil-level-title">{block.level}</h5>
              <ul className="phil-level-list">
                {block.items.map((item, i) => (
                  <li key={i} className="phil-level-item">{item}</li>
                ))}
              </ul>
            </div>
          );

        default:
          return null;
      }
    });
  };

  return (
    <div className="philosophy-container">

      {/* Custom sun scrollbar -- only shown when content is scrollable */}
      {isScrollable && (
        <div className="sun-scrollbar-track" aria-hidden="true">
          <div
            className="sun-scrollbar-thumb"
            style={{ top: `${scrollProgress * 100}%` }}
          >
            <SunIcon color="#d4af37" size={22} />
          </div>
        </div>
      )}

      <div
        className="philosophy-content"
        ref={contentRef}
        onScroll={handleScroll}
      >
        {/* Header row: back button left, title centred */}
        <div className="philosophy-header-row">
          <button className="back-arrow-philosophy" onClick={onBack}>
            Back
          </button>
          <h1 className="philosophy-main-title">Illuminating Surya</h1>
        </div>

        <p className="philosophy-intro">
          Contemplating the light that lights the light
        </p>

        <div className="philosophy-rule" />

        {/* Accordion sections */}
        <div className="philosophy-sections">
          {sections.map((section) => (
            <div
              key={section.id}
              className={`philosophy-card ${activeSection === section.id ? 'is-open' : ''}`}
            >
              <button
                className="section-header"
                onClick={() => toggleSection(section.id)}
                aria-expanded={activeSection === section.id}
              >
                <div className="section-header-text">
                  <h2 className="section-title-main">{section.title}</h2>
                  <p className="section-subtitle">{section.subtitle}</p>
                </div>
                <span className="expand-icon" aria-hidden="true">
                  {activeSection === section.id ? '-' : '+'}
                </span>
              </button>

              {activeSection === section.id && (
                <div className="section-content-philosophy">
                  {renderContent(section.content)}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="philosophy-footer">
          <p className="namaste">Namaste</p>
        </div>

      </div>
    </div>
  );
};

export default Philosophy;
