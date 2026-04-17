import React, { useRef, useState } from 'react';
import './Invocations.css';
import openingAudio from '../assets/audio/invocation_opening.mp3';
import closingAudio from '../assets/audio/invocation_closing.mp3';

const BackArrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 12H5M5 12L11 6M5 12L11 18"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const VolumeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 122.88 84.86" fill="white" aria-hidden="true">
    <path d="M11.32,19.85H33.89L52.56,1a3.55,3.55,0,0,1,5,0,3.48,3.48,0,0,1,1,2.51h0V81.3a3.56,3.56,0,0,1-6.1,2.49l-18.45-15H11.32A11.35,11.35,0,0,1,0,57.49V31.17A11.37,11.37,0,0,1,11.32,19.85ZM74.71,31.62A3.32,3.32,0,0,1,81,29.51c1.14,3.39,1.69,8.66,1.6,13.67s-.81,9.72-2.19,12.57a3.33,3.33,0,0,1-6-2.91c1-2,1.47-5.76,1.55-9.77a38.19,38.19,0,0,0-1.27-11.45Zm17.14-12.4A3.32,3.32,0,0,1,98,16.67c3.08,7.4,4.75,16.71,4.89,26s-1.21,18.25-4.14,25.51a3.31,3.31,0,0,1-6.15-2.47c2.6-6.44,3.79-14.67,3.67-23s-1.63-16.86-4.41-23.5ZM108.42,8.68a3.32,3.32,0,1,1,6-2.88,89.44,89.44,0,0,1,8.48,37.53c.1,12.58-2.44,25.12-8,35.81a3.31,3.31,0,1,1-5.89-3c5-9.71,7.32-21.17,7.23-32.72a82.47,82.47,0,0,0-7.83-34.7Z"/>
  </svg>
);

const MutedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 512 370.923" fill="white" aria-hidden="true">
    <path fill-rule="nonzero" d="M49.483 86.786h98.665l81.608-82.225c6.048-6.049 15.835-6.097 21.879-.049 3.077 2.979 4.587 6.949 4.587 10.968h.049v339.896c0 8.553-6.946 15.547-15.551 15.547-4.348 0-8.269-1.794-11.106-4.68l-80.663-65.537H49.483c-13.611 0-25.996-5.573-34.931-14.508C5.573 277.264 0 264.883 0 251.272V136.264c0-13.61 5.573-25.991 14.508-34.922 9.3-9.304 21.806-14.556 34.975-14.556zm426.164 29.255c8.48-8.244 22.046-8.058 30.29.422 8.245 8.48 8.058 22.046-.422 30.291l-40.248 39.135 39.132 40.244c8.244 8.48 8.058 22.046-.422 30.29-8.48 8.245-22.046 8.058-30.291-.422l-39.135-40.248-40.24 39.128c-8.48 8.244-22.046 8.057-30.291-.423-8.244-8.479-8.057-22.045.423-30.29l40.243-39.132-39.131-40.243c-8.244-8.48-8.058-22.046.422-30.291 8.48-8.244 22.046-8.057 30.29.422l39.136 40.248 40.244-39.131z"/>
  </svg>
);

const INVOCATIONS = [
  {
    id: 'opening',
    label: 'Opening Invocation',
    timing: 'Chanted before practice begins',
    audio: openingAudio,
    source: 'Īśā Upaniṣad 15-16',
    verses: [
      {
        lines: [
          {
            devanagari: 'हिरण्मयेन पात्रेण सत्यस्यापिहितं मुखम् ।',
            iast:       'hiraṇmayena pātreṇa satyasyāpihitaṃ mukham |',
          },
          {
            devanagari: 'तत्त्वं पूषन्नपावृणु सत्यधर्माय दृष्टये ॥ १५ ॥',
            iast:       'tattvaṃ pūṣannapāvṛṇu satyadharmāya dṛṣṭaye || 15 ||',
          },
        ],
        translation: 'The face of Truth is covered by a golden disc.\nO Sūrya, O Nourisher - remove it,\nso that I who am devoted to Truth may behold it.',
      },
    ],
    context: "These two verses from the Īśā Upaniṣad are among the most luminous prayers in the Vedic tradition. Addressed directly to Sūrya, they ask the sun to withdraw its overwhelming brilliance so that the true Self - the Puruṣa at the heart of the solar orb - may be recognised.\n\nThe prayer does not ask for something to arrive from outside. It asks for the veil to be lifted from what is already there. The final words - so'ham asmi, \"I am That\" - are not aspiration but recognition: the one praying and the light being prayed to are not two different things.\n\nThis is the perfect doorway into Surya Namaskar: not a request for light, but a remembering of it.",
  },
  {
    id: 'closing',
    label: 'Closing Invocation',
    timing: 'Chanted after practice completes',
    audio: closingAudio,
    source: 'Vedic mantra of salutation to Sūrya',
    verses: [
      {
        lines: [
          {
            devanagari: 'ॐ श्री सवित्रि सूर्य नारायणाय नमः',
            iast:       'oṃ śrī savitri sūrya nārāyaṇāya namaḥ',
          },
        ],
        translation: 'Salutations to the auspicious Sūrya - the stimulator of all life, the solar light that is also the supreme divine presence, Nārāyaṇa.',
      },
    ],
    context: "This mantra addresses the sun in three of his deepest aspects.\n\nSavitri - from the root sū, to stimulate, to bring forth - recognises the sun as the force that impels all life into motion. Every impulse toward growth, every movement of breath, every reaching toward the light is Savitri at work.\n\nSūrya is the visible solar orb, the light that illumines the world of form. To name Sūrya is to acknowledge the most direct and universally accessible form the formless takes.\n\nNārāyaṇa points to what lies behind and within the light itself - the supreme, all-pervading consciousness in which the sun, the practice, and the one who practises all arise and subside. The salutation is not only to the sun in the sky, but to the awareness in which all suns appear.\n\nTo close practice with this mantra is to complete the circle: the practice began with a recognition that the seeker and the sought are not two - and it ends with a bow to the light that was never separate from the one bowing.",
  },
];

const AudioButton = ({ audioSrc }) => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  if (!audioSrc) {
    return (
      <div className="invocation-audio-pending">
        <span>Audio coming soon</span>
      </div>
    );
  }

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={audioSrc} preload="none"
        onEnded={() => setPlaying(false)} />
      <button
        className={`invocation-audio-btn ${playing ? 'playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Stop chanting' : 'Hear the invocation'}
      >
        <span className="invocation-audio-icon-wrap">
          {playing ? <MutedIcon /> : <VolumeIcon />}
        </span>
        <span>{playing ? 'Stop' : 'Hear the invocation'}</span>
      </button>
    </>
  );
};

const VerseBlock = ({ verse, index, total }) => (
  <div className="invocation-verse-block">
    {total > 1 && (
      <p className="invocation-block-label">Verse {index + 1}</p>
    )}
    <div className="invocation-lines">
      {verse.lines.map((line, i) => (
        <div key={i} className="invocation-line-pair">
          <p className="invocation-devanagari">{line.devanagari}</p>
          <p className="invocation-iast">{line.iast}</p>
        </div>
      ))}
    </div>
    <div className="invocation-verse-divider" />
    <p className="invocation-translation">{verse.translation}</p>
    {index < total - 1 && <div className="invocation-divider" />}
  </div>
);

const Invocations = ({ onBack }) => (
  <div className="invocations-screen">

    <header className="invocations-header">
      <button className="invocations-back-btn" onClick={onBack} aria-label="Go back">
        <BackArrow />
      </button>
      <h1 className="invocations-title">Invocations</h1>
    </header>

    <div className="invocations-scroll">
      {INVOCATIONS.map((inv) => (
        <div key={inv.id} className="invocation-card">

          <div className="invocation-card-header">
            <h2 className="invocation-label">{inv.label}</h2>
            <p className="invocation-timing">{inv.timing}</p>
            {inv.source && <p className="invocation-source">{inv.source}</p>}
          </div>

          <AudioButton audioSrc={inv.audio} />

          {inv.verses && (
            <>
              <div className="invocation-divider" />
              {inv.verses.map((verse, i) => (
                <VerseBlock
                  key={i}
                  verse={verse}
                  index={i}
                  total={inv.verses.length}
                />
              ))}
            </>
          )}

          {inv.context && (
            <>
              <div className="invocation-divider" />
              <div className="invocation-text-block">
                <p className="invocation-block-label">Context</p>
                {inv.context.split('\n\n').map((para, i) => (
                  <p key={i} className="invocation-context">{para}</p>
                ))}
              </div>
            </>
          )}

        </div>
      ))}
    </div>
  </div>
);

export default Invocations;
