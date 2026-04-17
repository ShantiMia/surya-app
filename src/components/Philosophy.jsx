import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Philosophy.css';

const SunIcon = ({ color = '#d4af37', size = 22 }) => (
  <svg fill={color} width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8.031 16.5c0 4.143 3.358 7.5 7.5 7.5s7.5-3.357 7.5-7.5-3.357-7.5-7.5-7.5c-4.142 0-7.5 3.357-7.5 7.5zM15.531 3.75l-2.109 4.219h4.219l-2.11-4.219zM24.543 7.457l-4.475 1.491 2.982 2.983 1.493-4.474zM10.994 8.948l-4.474-1.491 1.491 4.475 2.983-2.984zM6.969 14.359l-4.219 2.11 4.219 2.109v-4.219zM24.031 18.641l4.219-2.109-4.219-2.109v4.218zM15.531 29.25l2.109-4.219h-4.219l2.11 4.219zM20.068 24.052l4.475 1.491-1.492-4.475-2.983 2.984zM6.52 25.543l4.475-1.491-2.983-2.983-1.492 4.474z" />
  </svg>
);

const Philosophy = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const contentRef = useRef(null);

  const handleScroll = useCallback(() => {
    const el = contentRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) { setIsScrollable(false); return; }
    setIsScrollable(true);
    setScrollProgress(el.scrollTop / scrollable);
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      const scrollable = el.scrollHeight - el.clientHeight;
      setIsScrollable(scrollable > 10);
      setScrollProgress(el.scrollTop / Math.max(scrollable, 1));
    }, 50);
    return () => clearTimeout(timer);
  }, [activeSection]);

  const sections = [
    {
      id: 'something-you-know',
      title: 'Something You Already Know',
      subtitle: 'What you have felt but perhaps not yet named',
      content: [
        { type: 'text', text: 'If you have practised Sūrya Namaskāra for any length of time, you have probably felt it -- a moment when the sequence becomes something other than exercise. The breath deepens. The mind quiets. Something gathers. You finish and feel not just warm and open in the body, but somehow more present than when you began.' },
        { type: 'text', text: 'Most practitioners sense this quality in the practice long before they can explain it. This app is an invitation to explore what is actually happening in those moments -- and to deepen it, deliberately, through the twelve names of Sūrya.' },
      ]
    },
    {
      id: 'why-sun',
      title: 'Why the Sun?',
      subtitle: 'The most natural form the formless takes',
      content: [
        { type: 'text', text: 'Every culture that has ever existed has looked for a form through which to approach the formless -- whatever name they give to the source of existence. And independently, without copying one another, every great civilisation on earth turned in the same direction. The Vedic seers, the ancient Egyptians, the Maya, the Druids, the early Greeks -- none of them needed to be taught this. They simply looked up.' },
        { type: 'text', text: 'The sun is the most natural form the formless takes. The food you eat is transformed sunlight. The warmth in your body right now is borrowed solar energy. Without the sun, there is no breath, no movement, no morning practice, no you.' },
        { type: 'text', text: 'In the Vedic understanding of how the universe unfolds, the elements emerge from the unmanifest in sequence -- Space, Air, and then Fire. Fire is the first element to possess rūpa -- visible, perceivable form. This makes Sūrya unique: the first moment the invisible becomes seeable. The most direct, most honest, most universally accessible form of the formless.' },
        { type: 'text', text: 'When you stand on your mat and face east, you are joining the longest continuous human gesture in history: turning toward the light that gives you life, and acknowledging it.' },
      ]
    },
    {
      id: 'simple-magic',
      title: 'The Simple Magic of Adding a Name',
      subtitle: 'What changes when mantra meets movement',
      content: [
        { type: 'text', text: 'Sūrya Namaskāra without the names is a beautiful physical practice. With the names, it becomes something else entirely.' },
        { type: 'text', text: 'Each of the twelve names of Sūrya is not a synonym for the sun. Each one is a quality -- a different facet of what the sun is and what it gives. When you join a name to a movement, that quality enters the body with the breath. The mantra is the intention; the movement is the embodiment of that intention.' },
        { type: 'text', text: 'Without a name, Prāṇāmasana is a stretch. With Mitrāya, it becomes a conscious act of opening the heart to unconditional friendliness -- felt in the body, not just understood in the mind. Without a name, the sweeping arc of the arms upward is a warm-up. With Ravaye, it becomes an invitation to clarity, to light moving through the whole front of the body, washing through any fogginess the morning has brought.' },
        { type: 'text', text: 'This is not philosophy being applied to movement. It is something more immediate than that: the practice changes quality. The body feels purposeful rather than mechanical. You are no longer doing yoga at the sun -- you are doing yoga as a participation in what the sun represents.' },
      ]
    },
    {
      id: 'what-is-happening',
      title: 'What Is Actually Happening',
      subtitle: 'Three levels, one practice',
      content: [
        { type: 'text', text: 'The practice works on three levels simultaneously.' },
        { type: 'text', text: 'The body is moving and generating heat -- tapas, in the language of the tradition. This physical dimension is complete and valuable on its own terms.' },
        { type: 'text', text: 'The breath is regulated and deepened by the rhythm of the sequence. Each exhale carrying a name becomes an offering rather than simply a release.' },
        { type: 'text', text: 'And the mind is given a single, meaningful point of focus. Instead of wandering -- planning the day, replaying last night, cataloguing discomforts -- the mind gathers around a quality that is worth dwelling in.' },
        { type: 'text', text: 'That third point is really the key. The names are concentration practice. They gather the mind. And a gathered mind, moving through a sequence with breath and intention, naturally settles into something that feels -- without needing to name it -- like meditation.' },
        { type: 'text', text: 'This is what the tradition calls upāsanā: meditative dwelling. Not thinking about a concept, but allowing a quality to become present in the body through sustained, embodied attention. Over time the names begin to live in the body rather than just the mind. Mitrāya softens something in the chest before you even consciously remember what it means. The practice begins to practise you.' },
      ]
    },
    {
      id: 'form-and-breath',
      title: 'Form and Breath',
      subtitle: 'The living continuity of the sequence',
      content: [
        { type: 'text', text: 'Each asana is not a standalone event. It arrives from the one before it and opens into the one that follows - a living continuity, each posture the breath of the next.' },
        { type: 'text', text: 'Within this continuity, natural flows arise. Upward movements carry their own exhilaration; forward bends invite humility. Each asana also holds a specific meditation - a focal point native to its form, inviting attention to settle where the body already knows to go.' },
        { type: 'text', text: 'The rhythm of the practice is not fixed. Season, time of day, the cycle of the moon, the circumstances of the moment - all of these shape the pace, the length, the frequency, and the sustained quality of each breath and each posture. The sequence may be dynamic or integrative, swift or slow.' },
        { type: 'text', text: 'Yet the destination does not change. Whether the practice moves like a river or rests like a lake, what it reveals at its end is the same: a mind grown calm, touching the edges of concentration - not grasping, but present. Dispassionate.' },
        { type: 'text', text: 'This is the ancient ground of all spiritual enquiry: Abhyasa - sustained practice - and Vairagya - dispassion. These two are not opposites. They are the two wings of the same bird.' },
      ]
    },
    {
      id: 'twelve-doorways',
      title: 'Twelve Names, Twelve Doorways',
      subtitle: 'A complete meditation in twelve movements',
      content: [
        { type: 'text', text: 'Each of the twelve names is a different quality of the sun -- and therefore a different quality of consciousness, of life, of practice.' },
        { type: 'text', text: 'Mitra: the sun as universal friend, the warmth that holds all things in relationship.' },
        { type: 'text', text: 'Ravi: the sun as clarifying radiance, the light that reveals things as they are.' },
        { type: 'text', text: 'Sūrya: the sun as the great impeller, the force behind all movement and becoming.' },
        { type: 'text', text: 'Pūṣan: the sun as nourisher, the warmth that causes all life to flourish.' },
        { type: 'text', text: 'And so on, through twelve distinct facets, twelve movements of the sequence, twelve invitations to embody a different quality of the light.' },
        { type: 'text', text: 'Moving through all twelve in a single session is a complete journey. Each flowing movement is a different doorway, a different quality, a different invitation. The practice becomes a complete meditation rather than a repeated physical action.' },
      ]
    },
    {
      id: 'how-deep',
      title: 'How Deep Does It Go?',
      subtitle: 'An invitation, never a requirement',
      content: [
        { type: 'text', text: 'For many practitioners, the experience of gathered attention and embodied quality is enough. The practice is complete at that level, and it is genuinely transformative.' },
        { type: 'text', text: 'For those who want to go further, the names have roots that go all the way down. The qualities they point to are explored in texts that are thousands of years old -- texts that ask, among other things, what the sun actually is at its deepest level, and what it has to do with the awareness looking through your eyes right now.' },
        {
          type: 'verse',
          plain: 'By what light does the sun shine?',
          source: 'Kaṭha Upaniṣad (Kṛṣṇa Yajur Veda)'
        },
        { type: 'text', text: 'It is not a riddle. It is an invitation -- to look not at the light, but at the awareness in which the light appears.' },
        {
          type: 'verse',
          devanagari: 'न तत्र सूर्यो भाति',
          transliteration: 'na tatra sūryo bhāti',
          translation: '"The sun does not shine there... all these shine after its shining."',
          source: 'Muṇḍaka Upaniṣad (Atharva Veda)'
        },
        { type: 'text', text: 'There is a light by which even the sun is seen. A prior awareness, never itself in darkness, by which all experience -- including the experience of sunlight -- is known.' },
        { type: 'text', text: 'The individual name cards carry this deeper inquiry for those who are ready for it. But it is never a requirement. The practice meets you exactly where you are, and takes you as far as you are willing to go.' },
      ]
    },
    {
      id: 'in-plain-words',
      title: 'In Plain Words',
      subtitle: 'What this practice offers, at every level',
      content: [
        { type: 'text', text: 'This practice meets you wherever you are. Here is what it offers at each level:' },
        { type: 'level-card', level: 'For the body', items: [
          'A complete morning movement practice that wakes the spine, opens the chest, and activates the whole body.',
          'Coordination of breath and movement that calms the nervous system.',
          'Exposure to morning light that regulates circadian rhythm and supports energy throughout the day.',
          'The physical heat generated becomes tapas -- a purifying inner fire.',
        ]},
        { type: 'level-card', level: 'For the mind', items: [
          'Each name is a meditative anchor -- it gathers the scattered mind to a single point.',
          'Chanting with movement trains sustained, embodied attention -- one of the foundations of meditation.',
          'The meanings of the names gradually purify the mind of reactive patterns (saṁskāras).',
          'Regular practice cultivates the inner quiet that makes everything else possible.',
        ]},
        { type: 'level-card', level: 'For the heart', items: [
          'The names become a daily act of gratitude -- a recognition that life is given, not earned.',
          'Each salutation trains the heart toward unconditional giving, the way the sun gives.',
          'The practice softens the sense of separation -- between self and world, between the one bowing and the one bowed to.',
          'It is a daily return to what is luminous in you, however the day began.',
        ]},
        { type: 'level-card', level: 'For the one who is ready', items: [
          'The practice is a moving meditation on a truth the Upaniṣads have been pointing toward for thousands of years: the light you are saluting and the awareness doing the saluting are not two different things.',
          'Each name is a key to a specific facet of the infinite -- twelve doorways into the same recognition.',
          'You are doing nothing less than reclaiming your identity as the light of all lights -- jyotir jyotiḥ.',
        ]},
        { type: 'closing', text: 'Oṃ Tat Sat' }
      ]
    },
    {
      id: 'how-to-use',
      title: 'How to Use This App',
      subtitle: 'A gentle orientation before you begin',
      content: [
        { type: 'text', text: 'This app has three sections:' },
        {
          type: 'bullets',
          items: [
            { label: 'Illuminating Sūrya', detail: 'this page. Read it once, return to it when you want to go deeper.' },
            { label: 'The Twelve Names', detail: "the heart of the app. Each name has its own card with etymology, meaning, a contemplation, and guidance for the corresponding movement." },
            { label: 'Sūrya Namaskāra', detail: 'the physical practice. Let the names you have studied become alive in the body.' },
          ]
        },
        { type: 'subheading', text: 'How to use the name cards' },
        {
          type: 'bullets',
          items: [
            { detail: 'Read the front of the card before practice -- let the essence land.' },
            { detail: 'Flip to the back and spend a few moments with the etymology and meaning.' },
            { detail: 'Choose one contemplation question to carry into your practice -- just one.' },
            { detail: 'Set the saṅkalpa before you begin, then let it go and simply move.' },
            { detail: "You don't need to understand everything. Let what resonates, resonate." },
          ]
        },
        { type: 'closing', text: 'There is no right way to use this app. The only wrong way is to rush.' }
      ]
    },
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
        case 'verse':
          return (
            <div key={idx} className="phil-verse">
              {block.plain && <p className="phil-verse-plain">{block.plain}</p>}
              {block.devanagari && <p className="phil-devanagari">{block.devanagari}</p>}
              {block.transliteration && <p className="phil-transliteration">{block.transliteration}</p>}
              {block.translation && <p className="phil-translation">{block.translation}</p>}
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

      {/* Fixed back button -- sits on top of the card background, inside the border */}
      <button className="back-arrow-philosophy" onClick={onBack} aria-label="Go back">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
          xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M19 12H5M5 12L11 6M5 12L11 18"
            stroke="currentColor" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="philosophy-inner">

        {/* Sun scrollbar */}
        {isScrollable && (
          <div className="sun-scrollbar-track" aria-hidden="true">
            <div className="sun-scrollbar-thumb" style={{ top: `${scrollProgress * 100}%` }}>
              <SunIcon color="#d4af37" size={22} />
            </div>
          </div>
        )}

        {/* Scrollable content */}
        <div className="philosophy-content" ref={contentRef} onScroll={handleScroll}>

          <h1 className="philosophy-main-title">Illuminating Sūrya</h1>
          <p className="philosophy-intro">Contemplating the light that lights the light</p>
          <div className="philosophy-rule" />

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
    </div>
  );
};

export default Philosophy;
