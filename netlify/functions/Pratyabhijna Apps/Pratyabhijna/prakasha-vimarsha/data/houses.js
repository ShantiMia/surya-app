// ═══════════════════════════════════════════════
//  PRAKASHA VIMARSHA · Bhava (House) Card Data
//  Border colour: #3a6bc8 (ultramarine blue)
// ═══════════════════════════════════════════════

const HOUSES = [
  { id:22, name:'First House', sanskrit:'लग्न', title:'Lagna · Self', numeral:'I', category:'house', catLabel:'Bhava · House I of XII', image:'images/houses/first-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'↑',l:'Ascendant'},{s:'♈',l:'Natural'},{s:'♂',l:'Karaka'}], keywords:['Self','Body','Identity','Beginning','Appearance','Vitality'], desc:`The First House is the threshold of incarnation — the precise angle at which the soul enters the world. It is the body, the face, the first impression, the primary lens through which all experience is filtered.`, attrs:[{v:'Angular',l:'Type'},{v:'Fire',l:'Nature'},{v:'Self',l:'Domain'}], essence:'"I am the doorway through which consciousness enters the world."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A luminous being stands at the threshold of a great arch, back to the viewer, stepping into light. The arch is inscribed with the symbols of all twelve signs — this soul carries the potential of all possibilities. A newborn child floats in the upper corner, first breath drawn, first cry released. A mirror reflects light on the other side — the soul about to enter the world of form and reflection.</p>
<p>The figure is made of light, not yet fully condensed into the density of matter. This is the First House moment: the instant between pure being and becoming, the threshold moment of incarnation when the eternal takes on its particular mask.</p>
<h2>The Cosmological Principle</h2>
<p>In Kashmir Shaivism, the arising of an individual soul is understood as Shiva taking on a particular form through his own freedom — <em>svatantrya</em>. The body is not a prison but a chosen instrument, the precise physical vehicle through which a particular set of experiences will be explored in this lifetime.</p>
<p>The Lagna — the rising sign — is the most personal and time-sensitive point in the entire chart. Unlike the Sun, which stays in a sign for thirty days, the Ascendant changes sign every two hours. It is the imprint of the exact moment and place of birth upon the cosmic field — the soul's unique entry point into the dance of <em>prakriti</em>.</p>
<p>The Lord of the Lagna (<em>Lagnesh</em>) is therefore the single most important planet in the chart — the ruler of the self, the body, and the fundamental orientation toward life. Its placement by sign, house, and aspect describes the essential character of this incarnation.</p>
<h2>Light and Shadow</h2>
<p>The First House at its best is the capacity for genuine self-expression — the willingness to be recognisably, distinctively, unapologetically oneself. Not performance, but presence. The person whose body and personality are in alignment with their soul's purpose moves through the world with a quality of naturalness that is immediately felt by others.</p>
<p>The First House also governs vitality — the fundamental life-force that determines how the soul engages with existence. When the First House is strong and its lord well-placed, there is a natural resilience, a quality of returning to oneself after difficulty, a bodily intelligence that knows what it needs.</p>

<p>The shadow of the First House is the identification of the Self with the self — the confusion of the boundless awareness that inhabits the body with the body and personality themselves. This produces the fundamental suffering of embodied existence: the sense of being a separate, vulnerable self that must defend itself against a world of other selves.</p>
<p>The work of the First House is ultimately the work of <em>pratyabhijna</em> — the recognition that the one who wears the mask is never identical with the mask, that the awareness behind the face is the same awareness that looks out from every face.</p>
<p><em>The Vedantic mirror:</em> if the First House is prominent -- a stellium of planets here, or a powerful Lagnesh -- the invitation is to notice the awareness that inhabits the body without being the body. The chart names the personality, the manner of presence, the physical tendencies. What it cannot name is the one who wears this particular configuration. The face is real. The mask is real. The one who chose to wear it has never been a mask.</p>
<h2>The First House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Rising</th><th>The Self Appears As</th></tr>
<tr><td>Mesha</td><td>Bold, direct, forward-moving; the pioneer who acts before reflecting</td></tr>
<tr><td>Vrishabha</td><td>Steady, sensory, unhurried; the one whose presence settles a room</td></tr>
<tr><td>Mithuna</td><td>Quick, communicative, mercurial; the face that changes with the thought</td></tr>
<tr><td>Karka</td><td>Receptive, nurturing, feeling; the one whose eyes hold the room's emotion</td></tr>
<tr><td>Simha</td><td>Radiant, commanding, warm; the one everyone turns toward</td></tr>
<tr><td>Kanya</td><td>Refined, precise, observant; the one who notices what others miss</td></tr>
<tr><td>Tula</td><td>Graceful, diplomatic, relational; the one who brings harmony</td></tr>
<tr><td>Vrishchika</td><td>Intense, magnetic, still; the one whose gaze carries depth</td></tr>
<tr><td>Dhanu</td><td>Expansive, philosophical, warm; the one who makes everyone feel included</td></tr>
<tr><td>Makara</td><td>Serious, structured, authoritative; the one who carries their weight with dignity</td></tr>
<tr><td>Kumbha</td><td>Unusual, distinctive, visionary; the one slightly out of time</td></tr>
<tr><td>Meena</td><td>Fluid, compassionate, permeable; the one in whom others see themselves</td></tr>
</table>
<h2>Planets in the First House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar identity is written directly on the body and manner. This person has natural authority and presence. The self is the primary curriculum -- learning to radiate without performance.</td></tr>
<tr><td>Chandra (Moon)</td><td>The emotional life is immediately visible. The face registers everything. A profoundly empathic presence that others find deeply nourishing, sometimes overwhelmingly so.</td></tr>
<tr><td>Mangala (Mars)</td><td>High physical energy, competitive drive, and directness. The body is an instrument of action. The curriculum is directing this force wisely rather than reactively.</td></tr>
<tr><td>Budha (Mercury)</td><td>Intelligence and communication define the personality. Quick, verbal, youthful in manner regardless of age. The mind is the primary vehicle of self-expression.</td></tr>
<tr><td>Guru (Jupiter)</td><td>A quality of natural wisdom and generosity in the presence. The body tends toward largeness. Others experience this person as expansive and inherently trustworthy.</td></tr>
<tr><td>Shukra (Venus)</td><td>Beauty, grace, and aesthetic sensibility in the physical form and manner. A naturally magnetic and pleasing presence. The curriculum is self-worth independent of approval.</td></tr>
<tr><td>Shani (Saturn)</td><td>A serious, structured presence that develops gravitas with age. Early life may feel constrained. After forty, the authority becomes genuinely earned and deeply respected.</td></tr>
<tr><td>Rahu</td><td>An unusual, distinctive, sometimes unsettling quality of presence. This person does not fit easily into existing categories. The self is a site of expansion into unfamiliar territory.</td></tr>
<tr><td>Ketu</td><td>A quality of otherworldliness and spiritual depth. The person may seem not quite fully embodied. Great capacity for detachment and spiritual insight from very early in life.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Stand in front of a mirror. Look at your own face — not to judge it, not to improve it, but simply to observe it as you would observe a landscape. Notice the particular arrangement of features that is entirely yours and no one else's. The specific quality of the eyes.</p>
<p>Then ask: <em>Who is looking at this face?</em> The face in the mirror cannot be looking — it is being looked at. The one doing the looking is not visible in the mirror. Sit with the presence of this invisible looker. This is the First House at its deepest level: not the mask, but the one who chose to wear it.</p>
</div>
<div class="skt-verse">
<span class="skt-text">तदेजति तन्नैजति तद्दूरे तद्वन्तिके<br>तदन्तरस्य सर्वस्य तदु सर्वस्यास्य बाह्यतः</span>
<span class="skt-trans"><em>It moves and it moves not; it is far and it is near; it is within all this, and it is also outside all this.</em><br>— Isha Upanishad 5</span>
</div>
<div class="essence-final">The First House is the teaching that you entered this world as a particular expression of the infinite — a unique angle of light through a unique prism, an irreplaceable configuration of qualities in service of an irreplaceable purpose. The body is the instrument; the face is the mask; and behind both is the awareness that has never been born and will never die, wearing its particular form for the joy of the particular.<br><br><em>Oṃ Prathama Bhavāya Namaha</em></div>` },
  { id:23, name:'Second House', sanskrit:'धन', title:'Dhana · Wealth', numeral:'II', category:'house', catLabel:'Bhava · House II of XII', image:'images/houses/second-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'₹',l:'Wealth'},{s:'♉',l:'Natural'},{s:'♃',l:'Karaka'}], keywords:['Wealth','Voice','Family','Values','Resources','Speech'], desc:`The Second House is the treasury of the soul — what is accumulated, what is valued, what is spoken. The voice is the most intimate form of wealth.`, attrs:[{v:'Succedent',l:'Type'},{v:'Earth',l:'Nature'},{v:'Wealth',l:'Domain'}], essence:'"My voice and my values are my truest wealth."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A singer sits at the centre of a treasury — shelves laden with vessels, gold coins scattered at their feet, a family sharing a meal in the upper corner, a balance weighing abundance in the other. The singer's mouth is open, a radiant halo emanating from the voice itself. A veena rests nearby. The entire image is golden — not the gold of greed but the gold of fullness, of ripeness, of the field at harvest.</p>
<p>The voice and the treasure are the same image. What you truly value, you will speak about. What you speak, you will accumulate. What you accumulate shapes the family you build. The Second House is the house of what you carry forward — from the past into the present, from the present into the future.</p>
<h2>The Cosmological Principle</h2>
<p>In the Vedic understanding, <em>dhana</em> — wealth — is not merely material accumulation. It encompasses everything of value that is retained and built upon: the treasury of memory, the wealth of family tradition, the accumulated skills of many lifetimes, the richness of the spoken word.</p>
<p>The Second House is also the house of <em>vak</em> — speech — one of the five <em>karmendriyas</em>, the organs of action. The tradition holds that speech is sacred: it is the power of <em>Saraswati</em>, the goddess of learning, and the misuse of speech (harsh words, untruth, careless utterance) depletes the treasury just as surely as reckless spending. The teaching of the Second House is that how you speak is how you value.</p>
<h2>Light and Shadow</h2>
<p>The Second House at its best is the quality of genuine abundance — not the hoarding of more than is needed, but the rich, full quality of one who is deeply nourished and can therefore nourish others. The tradition of the family meal, the sharing of food and story across generations, the knowledge passed from elder to child: this is the Second House in its fullness.</p>
<p>The voice as gift is also central here. The Second House rules the throat, and those with a strong, well-aspected Second House often have voices that carry an unusual quality of warmth and authority — voices that are in themselves a form of wealth.</p>

<p>The shadow of the Second House is the equation of worth with wealth — the person who knows their own value only through their possessions, their family status, their accumulated achievements. The related shadow is speech as weapon: the harsh, critical voice that depletes rather than nourishes.</p>
<p>The deeper teaching is that the Second House wealth is always inherited before it is earned — we receive a family, a language, a tradition before we have done anything to deserve it. The work is to receive this inheritance consciously, to understand what is truly of value within it, and to pass on something more refined than what was received.</p>
<p><em>The Vedantic mirror:</em> if the Second House is prominent -- a stellium here, or its lord powerfully placed -- the invitation is to notice the difference between the treasury and the one who tends it. The wealth, the voice, the family values are all objects in awareness. The awareness that receives the voice and holds the values is not itself a value, cannot be accumulated, cannot be depleted. What you truly are cannot be put in a vessel. It is the one who pours.</p>
<h2>The Second House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Treasury Holds</th></tr>
<tr><td>Mesha</td><td>Bold speech; money earned through courage; a family of warriors</td></tr>
<tr><td>Vrishabha</td><td>The best placement — deep abundance, beautiful voice, lasting material wealth</td></tr>
<tr><td>Mithuna</td><td>Wealth through words; multiple streams; a family of storytellers</td></tr>
<tr><td>Karka</td><td>Wealth connected to land and nourishment; a deeply feeling family tradition</td></tr>
<tr><td>Simha</td><td>A generous treasury; a commanding voice; family of distinction</td></tr>
<tr><td>Kanya</td><td>Wealth built through precise skill; a refined voice; a family of craftspeople</td></tr>
<tr><td>Tula</td><td>Wealth through beauty and relationship; a melodious voice; a harmonious family</td></tr>
<tr><td>Vrishchika</td><td>Hidden wealth; a penetrating voice; a family with depth and secrets</td></tr>
<tr><td>Dhanu</td><td>Wealth through teaching; a warm, authoritative voice; a philosophical family</td></tr>
<tr><td>Makara</td><td>Wealth built slowly and kept carefully; a voice of gravity; a family of builders</td></tr>
<tr><td>Kumbha</td><td>Wealth shared with the collective; an unusual voice; a family of visionaries</td></tr>
<tr><td>Meena</td><td>Wealth through inspired work; a voice of deep feeling; a family of the sacred</td></tr>
</table>
<h2>Planets in the Second House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar authority expressed through the voice and the management of resources. Truth-telling is a primary value. Financial integrity and the courage to speak one's truth are the curriculum.</td></tr>
<tr><td>Chandra (Moon)</td><td>The emotional life is deeply connected to material security. The voice is naturally melodious and nourishing. Wealth fluctuates with the emotional tides; the family is the primary source of nourishment.</td></tr>
<tr><td>Mangala (Mars)</td><td>Direct, sometimes blunt speech. Strong earning capacity through courageous action. The voice can wound as well as inspire. The curriculum is the word as instrument rather than weapon.</td></tr>
<tr><td>Budha (Mercury)</td><td>Exceptional intellectual and communicative gifts generate wealth. The voice is precise and versatile. Writing, teaching, and trade as natural paths to abundance.</td></tr>
<tr><td>Guru (Jupiter)</td><td>One of the finest placements for wealth and speech. Genuine abundance, a warm and authoritative voice, and a family tradition of wisdom and generosity.</td></tr>
<tr><td>Shukra (Venus)</td><td>Wealth through beauty, art, and aesthetic sensibility. A voice of unusual beauty. The family carries a quality of refinement. Natural gift for accumulating beautiful things.</td></tr>
<tr><td>Shani (Saturn)</td><td>Wealth built slowly, carefully, and to last. A voice of gravity and authority. The relationship to resources is serious and disciplined. Abundance arrives in the second half of life.</td></tr>
<tr><td>Rahu</td><td>Unusual relationship to wealth -- often dramatic gains and losses. The voice is distinctive and sometimes unsettling. Hunger for material security that must be examined and directed wisely.</td></tr>
<tr><td>Ketu</td><td>Detachment from material accumulation, sometimes to the point of difficulty. Unusual speech patterns or a voice that carries a quality of otherworldliness. Wealth through non-attachment.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Sit quietly and bring to mind the treasury of what you genuinely value — not what you think you should value, but what you actually return to, what sustains you, what makes life feel rich. Let the list be honest and specific.</p>
<p>Now consider your voice — how you typically speak to yourself, to those closest to you. Is this the voice of someone tending a treasury? Or the voice of someone spending carelessly from it?</p>
<p><em>The Second House practice is simply this: speak as though words are currency, as though what you say shapes what you accumulate, as though the quality of your voice is the quality of your world.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">वागर्थाविव सम्पृक्तौ वागर्थप्रतिपत्तये<br>जगतः पितरौ वन्दे पार्वतीपरमेश्वरौ</span>
<span class="skt-trans"><em>As word and meaning are inseparable, I bow to the parents of the world, Parvati and Parameshvara, to understand the nature of word and meaning.</em><br>— Kalidasa, Raghuvamsha</span>
</div>
<div class="essence-final">The Second House is the teaching that genuine wealth is not what you have accumulated but what you are capable of receiving — the fullness of the one who knows their own value, speaks from that knowing, and therefore builds a treasury that nourishes not only themselves but every generation that comes after.<br><br><em>Oṃ Dvitīya Bhavāya Namaha</em></div>` },
  { id:24, name:'Third House', sanskrit:'पराक्रम', title:'Parakrama · Courage', numeral:'III', category:'house', catLabel:'Bhava · House III of XII', image:'images/houses/third-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'✍',l:'Expression'},{s:'♊',l:'Natural'},{s:'♂',l:'Karaka'}], keywords:['Courage','Siblings','Communication','Skills','Short Travel','Effort'], desc:`The Third House is the house of the hands and the voice — the courage to make something and send it into the world. Siblings, short journeys, the neighbourhood of the mind.`, attrs:[{v:'Cadent',l:'Type'},{v:'Air',l:'Nature'},{v:'Expression',l:'Domain'}], essence:'"Courage is the willingness to put what I feel into form."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A writer at a candlelit desk releases a scroll from one hand — it transforms into birds in flight, joining a sky full of letters, maps, and messages streaming toward the horizon. A raven delivers a message. Through the window: siblings playing on one side, a pilgrim setting out on the other. The scene is split between the intimate local world and the infinite world of communication flowing between minds.</p>
<p>The crow/raven is the perfect Third House creature — Mercury's bird in the Indian tradition, the carrier of messages between worlds, the intelligent one who learns human speech. The scrolls becoming birds is the essential Third House image: the thought that takes wing and becomes a living thing in the world, connecting minds across distance.</p>
<h2>The Cosmological Principle</h2>
<p>The Third House is called <em>Parakrama</em> — courage, initiative, the power of the arms. It is also the house of <em>vak shakti</em> in its active, outward dimension: not speech as value (Second House) but speech as act — the word sent into the world, the letter dispatched, the voice raised.</p>
<p>In Kashmir Shaivism, <em>kriya shakti</em> — the power of action — requires not only will but the capacity to give the will a form that can travel. The Third House is where the inner impulse (<em>spanda</em>) of the First House finds its primary vehicle: the hand, the voice, the written word, the local journey. It is the house of all short-range extensions of the self into the world.</p>
<h2>Light and Shadow</h2>
<p>The Third House at its best is the gift of genuine communication — the capacity to send something of yourself into the world in a form that can be received by another. This requires both courage (the willingness to be heard) and skill (the capacity to shape the message). The great Third House gift is the ability to make the internal external — to take the interior life and give it a form that builds bridges between minds.</p>
<p>The sibling relationship — the Third House's most intimate domain — is also where we first learn to negotiate with an equal, first discover that another person has an interior life as real as our own, first practice the art of communication with someone who is like us but not us.</p>

<p>The shadow of the Third House is the word used as substitute for action — the endless drafting of plans that are never executed, the communication that replaces the relationship it describes. There is also the shadow of the voice used as weapon: the cutting remark, the strategic withholding of information, the communication designed to diminish rather than connect.</p>
<p>The deeper shadow is the person so invested in the local, the immediate, and the communicable that they never make the journey to the territory beyond the local — the Ninth House, the Third's opposite, which holds the philosophy that gives all the communication its meaning.</p>
<p><em>The Vedantic mirror:</em> if the Third House is prominent -- a stellium here, or Mercury powerfully placed -- the invitation is to notice the awareness that precedes every act of communication. Before the word is spoken, before the hand moves, before the thought is formed, there is a quality of presence that is not itself a message. The scroll becomes a bird and flies. The awareness that watched the writing has not itself taken flight. It was here before the first letter. It will be here after the last.</p>
<h2>The Third House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Communication Has This Quality</th></tr>
<tr><td>Mesha</td><td>Direct, courageous, sometimes blunt; the hands move before the mind catches up</td></tr>
<tr><td>Vrishabha</td><td>Steady, melodious, unhurried; communication that carries weight</td></tr>
<tr><td>Mithuna</td><td>The best placement — quick, multi-faceted, endlessly interesting</td></tr>
<tr><td>Karka</td><td>Feeling-based communication; the message carries emotional resonance</td></tr>
<tr><td>Simha</td><td>Authoritative, warm, naturally commanding; the voice that the room hears</td></tr>
<tr><td>Kanya</td><td>Precise, careful, editorial; communication as craft</td></tr>
<tr><td>Tula</td><td>Diplomatic, harmonious, seeking common ground</td></tr>
<tr><td>Vrishchika</td><td>Penetrating, strategic, carrying depth beneath the surface</td></tr>
<tr><td>Dhanu</td><td>Philosophical, expansive, inspiring; communication that points toward meaning</td></tr>
<tr><td>Makara</td><td>Serious, purposeful, authoritative; communication that carries earned weight</td></tr>
<tr><td>Kumbha</td><td>Visionary, unusual, ahead of its time; the communication of ideas</td></tr>
<tr><td>Meena</td><td>Poetic, imagistic, porous; communication that moves through feeling</td></tr>
</table>
<h2>Planets in the Third House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar force in communication and creative effort. A naturally authoritative communicator. The relationship with siblings may be significant; courage is the curriculum of expression.</td></tr>
<tr><td>Chandra (Moon)</td><td>Emotional processing happens through making and communicating. The hands make things that carry feeling. Writing and speaking as primary forms of emotional release.</td></tr>
<tr><td>Mangala (Mars)</td><td>Tremendous creative drive and the courage to express. Writing and speaking with fire. The sibling relationship may involve competition. The hands are unusually gifted for physical skill.</td></tr>
<tr><td>Budha (Mercury)</td><td>Mercury is at home here -- exceptional communicative gifts, quick hands, intellectual versatility. The writer, editor, teacher, or communicator whose voice is their primary instrument.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Communication of genuine wisdom and expansive understanding. The teacher in the neighbourhood. Siblings may be philosophically significant. Short journeys carry grace.</td></tr>
<tr><td>Shukra (Venus)</td><td>Beautiful, harmonious, aesthetically refined communication. The writer of beauty, the musician, the one whose hands make lovely things. The sibling relationship carries a quality of grace.</td></tr>
<tr><td>Shani (Saturn)</td><td>Communication that carries earned weight and disciplined precision. Slow to speak, but what is spoken endures. The sibling relationship may be karmic and formative.</td></tr>
<tr><td>Rahu</td><td>Unusual, unconventional, or prolific communication. Often a distinctive or striking writing voice. The desire to communicate at scale -- the mass communicator, the digital native.</td></tr>
<tr><td>Ketu</td><td>Communication that arrives from beyond the ordinary mind -- intuitive, non-linear, sometimes difficult to articulate. Past-life skills in writing or craft that surface naturally and early.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Write a letter you will not send — to someone with whom something remains unspoken. Write it with full honesty. Not to be cruel, not to be kind, but simply to say exactly what is true. Feel what it is like to give the interior life a form — to make the invisible visible through language.</p>
<p>Then notice: what in you was changed by the act of writing, regardless of whether the letter is ever sent? <em>This is the Third House teaching: the act of expression transforms the one who expresses, not only the one who receives.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">वाचमष्टापदीं धेनुं सत्यस्य परमं पदम्</span>
<span class="skt-trans"><em>Speech is the eight-footed cow; truth is the highest goal.</em><br>— Rigveda</span>
</div>
<div class="essence-final">The Third House is the teaching that courage and communication are the same act — that to speak truly is always an act of courage, that to communicate is always to make a journey toward another, and that the hand that writes, the voice that speaks, and the foot that sets out on the local road are all expressions of the single impulse: the self reaching toward the world.<br><br><em>Oṃ Tṛtīya Bhavāya Namaha</em></div>` },
  { id:25, name:'Fourth House', sanskrit:'सुख', title:'Sukha · Happiness', numeral:'IV', category:'house', catLabel:'Bhava · House IV of XII', image:'images/houses/fourth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'⌂',l:'Home'},{s:'♋',l:'Natural'},{s:'☽',l:'Karaka'}], keywords:['Home','Mother','Heart','Roots','Land','Inner Peace'], desc:`The Fourth House is the innermost sanctum — the home, the mother, the ancestral roots, the quality of one's inner life. What remains when all outer achievement is set aside.`, attrs:[{v:'Angular',l:'Type'},{v:'Water',l:'Nature'},{v:'Home',l:'Domain'}], essence:'"The home I carry within me is the foundation of everything I build."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A woman sits at the threshold of a home — half inside the warm lamplight, half in the cosmic night. The door stands open between the domestic and the infinite. A mother embraces a child in the upper corner; a meditating sage sits above tree roots in the other. A river flows past. The image holds what the Fourth House always holds: the particular and the universal, the personal and the timeless, the home you were born into and the home that is your own deepest nature.</p>
<h2>The Cosmological Principle</h2>
<p>The Fourth House — <em>Sukha Bhava</em>, the house of happiness — is the most interior of all houses. It is the <em>hridaya</em>, the heart-cave of the chart: the place where the soul goes when it needs to rest, to recover, to remember what it is beneath all its activities in the world.</p>
<p>The Moon is the natural significator (<em>karaka</em>) of the Fourth House — the planet of <em>chitta</em>, of memory and feeling-knowing, of the inner world that is carried everywhere even when the outer world changes completely. The Fourth House is where the Moon lives most naturally: in the depth of the night sky, reflecting the light of the sun inward rather than outward.</p>
<p>In Kashmir Shaivism, the heart — <em>hridaya</em> — is not merely the emotional centre but the seat of pure consciousness itself. The <em>Pratyabhijnahridayam</em> — the Heart of Recognition — places the recognition of one's true nature precisely here: not in the heights of philosophical abstraction but in the intimacy of the innermost chamber.</p>
<h2>Light and Shadow</h2>
<p>The Fourth House at its best is the quality of genuine rootedness — the capacity to feel at home in oneself regardless of external circumstances. This is not the rootedness of rigidity but the rootedness of the deep tree: secure enough to bend without breaking, established enough to remain through storms.</p>
<p>The gift of a strong Fourth House is also the capacity to create sanctuary for others — to make the home a place where people feel genuinely held, where the tender and unfinished parts of a person can rest without judgment.</p>

<p>The shadow of the Fourth House is the home as fortress — the inner world so protected that nothing new can enter, the emotional security purchased at the price of genuine contact with life. There is also the shadow of the unprocessed ancestral inheritance: the emotional patterns, wounds, and loyalties passed down through the family system that operate below the level of conscious awareness.</p>
<p><em>The Vedantic mirror:</em> if the Fourth House is prominent -- a stellium here, or the Moon powerfully placed -- the invitation is to notice the awareness that is prior even to the innermost room. The <em>hridaya</em> -- the heart-cave -- is the seat of consciousness in the Shaiva tradition. But consciousness is not contained in the heart-cave; the heart-cave arises within consciousness. The home you carry is real. The one who carries it has never needed a home.</p>
<h2>The Fourth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Home and Inner World Has This Quality</th></tr>
<tr><td>Mesha</td><td>A dynamic, energetic home; emotional directness; a mother of courage</td></tr>
<tr><td>Vrishabha</td><td>A beautiful, stable home; deep emotional roots; a nourishing mother</td></tr>
<tr><td>Mithuna</td><td>A home full of books and conversation; an intellectually curious mother</td></tr>
<tr><td>Karka</td><td>The deepest roots; a profoundly feeling home; the mother as central figure</td></tr>
<tr><td>Simha</td><td>A grand, warm home; a mother of presence; pride in the family</td></tr>
<tr><td>Kanya</td><td>A well-ordered home; a precise and caring mother; high standards at the roots</td></tr>
<tr><td>Tula</td><td>A beautiful, harmonious home; a mother of grace; aesthetic values in the foundation</td></tr>
<tr><td>Vrishchika</td><td>A home of depth and intensity; powerful ancestral currents; a transformative mother</td></tr>
<tr><td>Dhanu</td><td>A philosophical home; a mother who teaches; roots in a tradition</td></tr>
<tr><td>Makara</td><td>A structured, enduring home; a serious mother; deep respect for lineage</td></tr>
<tr><td>Kumbha</td><td>An unconventional home; community as family; a visionary mother</td></tr>
<tr><td>Meena</td><td>A sanctuary home; a deeply feeling mother; roots in the sacred</td></tr>
</table>
<h2>Planets in the Fourth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar force in the home and inner life. A strong connection to the father or paternal lineage. The inner life is central to identity. The curriculum is finding one's own authority independent of the family.</td></tr>
<tr><td>Chandra (Moon)</td><td>The Moon's most natural placement. Profoundly cultivated inner world; deep connection to the mother; home is genuinely sacred. The emotional intelligence is the greatest resource.</td></tr>
<tr><td>Mangala (Mars)</td><td>Dynamic, energetic home life. The mother may be a figure of courage and directness. The inner world contains both fire and tenderness. Real estate and property as areas of activity.</td></tr>
<tr><td>Budha (Mercury)</td><td>An intellectually rich home full of books and ideas. The emotional life is processed through thought. The mother may be communicative and intellectually curious. Learning happens at home.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Profound blessing on the home and inner life. A wise, generous mother or family tradition. The inner world is vast and optimistic. Deep contentment and the capacity to create sanctuary for others.</td></tr>
<tr><td>Shukra (Venus)</td><td>A beautiful, harmonious home is both a need and a natural gift. The mother carries a quality of beauty and grace. The inner life is aesthetic and deeply feeling. Land and property as sources of abundance.</td></tr>
<tr><td>Shani (Saturn)</td><td>Early home life may be austere, challenging, or structured. The inner world is serious and self-reliant. Deep contentment arrives in the second half of life when Saturn's lessons have been integrated.</td></tr>
<tr><td>Rahu</td><td>Unusual home circumstances or an unconventional relationship to roots. The inner world is expansive and sometimes restless. Strong desire for a home that does not yet exist -- the home of the future self.</td></tr>
<tr><td>Ketu</td><td>A quality of detachment from home and roots. The inner world is vast and somewhat unworldly. The spiritual life is the truest home. Great capacity for solitude and inner peace that does not depend on outer circumstances.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Close your eyes. Imagine the most peaceful, safe, nourishing place you have ever known — real or imagined. Enter it fully. Feel its qualities: the light, the temperature, the sounds, the sense of being completely held.</p>
<p>Now ask: <em>Where is this place located?</em> You will discover it is not outside you. It is the quality of awareness itself when it rests in its own nature. <em>This is the Fourth House teaching: the home you are seeking has always been the awareness in which all seeking occurs.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">यो वै भूमा तत् सुखम्। नाल्पे सुखमस्ति।</span>
<span class="skt-trans"><em>The Infinite alone is happiness. There is no happiness in the small.</em><br>— Chandogya Upanishad 7.23</span>
</div>
<div class="essence-final">The Fourth House is the teaching that the home you have been searching for in every relationship, every achievement, every place — is the awareness itself in which all of this appears. The lamp in the window is your own light, recognised at last as the light it always was.<br><br><em>Oṃ Caturtha Bhavāya Namaha</em></div>` },
  { id:26, name:'Fifth House', sanskrit:'पुत्र', title:'Putra · Creativity', numeral:'V', category:'house', catLabel:'Bhava · House V of XII', image:'images/houses/fifth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'✦',l:'Creativity'},{s:'♌',l:'Natural'},{s:'♃',l:'Karaka'}], keywords:['Creativity','Children','Intelligence','Love','Play','Joy'], desc:`The Fifth House is the house of the heart in full expression — creativity, children, romance, speculation, the pure joy of making something that didn't exist before.`, attrs:[{v:'Trine',l:'Type'},{v:'Fire',l:'Nature'},{v:'Joy',l:'Domain'}], essence:'"Creation is the soul recognising itself in what it makes."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A great flowering tree blazes with light at dusk — children climb its branches, an artist paints it on a canvas to the left, a poet reads beneath it to the right. A child holds up a drawing in the corner; a couple receives a newborn in the other. The tree is the Fifth House itself: the creative life-force that generates both literal children and the children of the mind — poems, paintings, ideas, the works that carry something of us into the world beyond our own lifetime.</p>
<h2>The Cosmological Principle</h2>
<p>The Fifth House is <em>Putra Bhava</em> — the house of children — but its scope is far wider than the literal. In the Vedic tradition, the <em>putra</em> (offspring) includes all creative acts: the work that embodies the soul's intelligence, the student who carries the teacher's understanding forward, the inspired action that arises not from calculation but from the pure overflow of inner fullness.</p>
<p>Jupiter is the natural significator of the Fifth House — the planet of <em>anugraha</em>, of grace, of the natural intelligence of the cosmos expressing itself through the individual. The Fifth House is where this grace becomes personal: the particular form of creative intelligence that is yours alone, the unique angle of the universal light that only you can express.</p>
<p>In Kashmir Shaivism, <em>vimarsha</em> — the self-reflective power of consciousness — delights in its own expressions. Creation is not a burden or a duty; it is how consciousness knows itself. The Fifth House is the chart's primary site of this joyful self-knowing through making.</p>
<h2>Light and Shadow</h2>
<p>The Fifth House at its best is the capacity for genuine play — the state in which the boundary between the maker and the made dissolves, where the work flows without effort because the self has stepped out of the way. This is <em>lila</em> — divine play — the universe's primary mode of being, expressed through the individual's creative act.</p>

<p>The shadow of the Fifth House is the creative act performed for approval — the work made not from inner fullness but from the hunger for recognition. This produces work that is technically accomplished but spiritually empty: the performance that mistakes applause for the real thing.</p>
<p>There is also the shadow of the Fifth House's natural confidence becoming arrogance — the creative person so convinced of their own vision that they cannot hear genuine feedback, cannot grow, cannot be surprised by their own work.</p>
<p><em>The Vedantic mirror:</em> if the Fifth House is prominent -- a stellium here, or Jupiter powerfully placed -- the invitation is to notice the awareness behind the creative act. The work is made; the work is released; the awareness that watched the making has not changed. Consciousness delights in its own expressions not because it needs them but because delight is its nature. The child given to the world is real. The one who gave it was never diminished by the giving.</p>
<h2>The Fifth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>Creativity and Children Express As</th></tr>
<tr><td>Mesha</td><td>Bold, pioneering creativity; children with strong personalities; passionate romances</td></tr>
<tr><td>Vrishabha</td><td>Sensory, craft-based creativity; steady, devoted children; slow-burning romances</td></tr>
<tr><td>Mithuna</td><td>Linguistic, conceptual creativity; curious, communicative children</td></tr>
<tr><td>Karka</td><td>Emotional, feeling-based creativity; sensitive children; deeply nourishing romances</td></tr>
<tr><td>Simha</td><td>The best placement — radiant, original creativity; sovereign children; grand romances</td></tr>
<tr><td>Kanya</td><td>Precise, crafted creativity; thoughtful children; romances that deepen through service</td></tr>
<tr><td>Tula</td><td>Aesthetic, relational creativity; graceful children; beautifully balanced romances</td></tr>
<tr><td>Vrishchika</td><td>Deep, transformative creativity; intense children; profound, initiatory romances</td></tr>
<tr><td>Dhanu</td><td>Philosophical, expansive creativity; children who are seekers; romances as adventures</td></tr>
<tr><td>Makara</td><td>Sustained, structured creativity; responsible children; serious, long-term romances</td></tr>
<tr><td>Kumbha</td><td>Innovative, collective creativity; unusual children; unconventional romances</td></tr>
<tr><td>Meena</td><td>Inspired, visionary creativity; sensitive children; romances of deep merger</td></tr>
</table>
<h2>Planets in the Fifth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar creativity -- radiant, original, generous. A natural teacher and leader. Children are a central curriculum. The love life is experienced with great warmth and pride. Creative self-expression as a form of soul work.</td></tr>
<tr><td>Chandra (Moon)</td><td>Emotions pour into creativity and play. This placement falls in love easily and deeply. Children bring profound joy. The inner life is generous; creative work as a form of emotional processing.</td></tr>
<tr><td>Mangala (Mars)</td><td>Fierce creative drive and the courage to make bold, original work. Passionate romances. Children with strong personalities. The competitive quality of Mars can energise creative output when wisely directed.</td></tr>
<tr><td>Budha (Mercury)</td><td>Creative work that is primarily linguistic, intellectual, and witty. Clever children. The love life has a distinctly playful, conversational quality. Writing, design, and conceptual work as natural creative forms.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Jupiter's finest placement -- the most abundant creative gifts, great joy in children, blessed romantic life. Genuine inspiration flows freely. The capacity for genuine play never leaves this person.</td></tr>
<tr><td>Shukra (Venus)</td><td>Exceptional artistic gifts and a deep love of beauty in creative work. Romantic life is rich and significant. Children or students who are aesthetically sensitive. The creative act as an expression of love.</td></tr>
<tr><td>Shani (Saturn)</td><td>Creativity developed through sustained discipline rather than spontaneous inspiration. Children may be few or come late. Romances that deepen slowly into something enduring. The work that lasts is built here.</td></tr>
<tr><td>Rahu</td><td>Unusual, prolific, or unconventional creative output. Passionate and sometimes turbulent romances. A hunger for recognition that must be examined. The creative life as a site of karmic intensity and breakthrough.</td></tr>
<tr><td>Ketu</td><td>Creative gifts that arrive from beyond the ordinary rational mind. Detachment from recognition even while producing significant work. Past-life creative mastery that resurfaces. Children or students who are spiritually attuned.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Set aside thirty minutes. Choose a creative medium — writing, drawing, movement, music, cooking, anything. Make something with no audience in mind, no purpose beyond the making itself. Do not judge it. Do not save it. Simply make it and release it.</p>
<p>Notice what happens to the ordinary sense of self during those thirty minutes. Notice whether there is a quality of absorption, of timelessness, of being more fully present than in most activities. <em>This absorption is the Fifth House teaching: the creative act as a gate into the present moment, the made thing as proof that you were fully here.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">यदा सर्वे प्रमुच्यन्ते कामा येऽस्य हृदि श्रिताः<br>अथ मर्त्योऽमृतो भवति</span>
<span class="skt-trans"><em>When all the desires that cling to the heart fall away, then the mortal becomes immortal.</em><br>— Katha Upanishad 2.3.14</span>
</div>
<div class="essence-final">The Fifth House is the teaching that you were made to make things — that the joy of creation is not a luxury but a necessity of the soul, that the child you give to the world (in whatever form it takes) carries something irreplaceable, and that the play of consciousness through your particular hands is one of the ways the universe knows itself.<br><br><em>Oṃ Pañcama Bhavāya Namaha</em></div>` },
  { id:27, name:'Sixth House', sanskrit:'रिपु', title:'Ripu · Service', numeral:'VI', category:'house', catLabel:'Bhava · House VI of XII', image:'images/houses/sixth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'⚕',l:'Healing'},{s:'♍',l:'Natural'},{s:'♂',l:'Karaka'}], keywords:['Service','Health','Obstacles','Enemies','Discipline','Mastery'], desc:`The Sixth House is where difficulty becomes mastery — the house of the obstacle that, met with enough sustained attention, becomes the teacher.`, attrs:[{v:'Cadent',l:'Type'},{v:'Earth',l:'Nature'},{v:'Service',l:'Domain'}], essence:'"Every difficulty is an invitation to a deeper mastery."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A healer bends over a sick figure by lamplight, the medicine jars and herbs arranged around them. A warrior with a sword stands watch in the upper right; a figure climbs difficult stone steps in the upper left. A small mongoose sits alert in the corner — the creature who faces the snake without flinching, the perfect symbol of the Sixth House: the one who meets adversity directly and is not consumed by it. Scattered astrological charts lie on the ground — knowledge applied in service of the suffering body.</p>
<h2>The Cosmological Principle</h2>
<p>The Sixth House is <em>Shatru Bhava</em> (the house of enemies), <em>Ari Bhava</em> (the house of adversaries), and <em>Ripu Bhava</em> — but its deepest name in classical texts is the house of <em>shad-ripu</em>: the six inner enemies that the tradition names as the true obstacles to liberation. These are <em>kama</em> (desire), <em>krodha</em> (anger), <em>lobha</em> (greed), <em>moha</em> (delusion), <em>mada</em> (pride), and <em>matsarya</em> (envy). The Sixth House, in other words, is not primarily about external enemies but the inner adversaries that must be faced, engaged, and ultimately integrated.</p>
<p>Mars and Saturn are the natural significators here — the planets of disciplined effort and the willingness to endure. The Sixth House governs <em>seva</em> (selfless service), the daily routine, health and the maintenance of the body, work in its practical dimension, and the capacity to face what is difficult without either avoiding it or being overwhelmed by it.</p>
<p>In Kashmir Shaivism, every obstruction that appears in the field of experience is understood as Shakti in a contracted form — the same divine energy that flows freely as grace, appearing in a condensed and challenging form as the very friction through which the soul develops its capacity. The enemy is not separate from the Self. The illness is not separate from the teaching. The Sixth House is the house of this recognition.</p>
<h2>Light and Shadow</h2>
<p>The Sixth House at its best is the capacity for disciplined, sustained effort in service of something beyond the self. The gift here is the warrior's quality of <em>virya</em> — not aggression, but the willingness to engage fully with difficulty, to show up for the unglamorous daily work, to maintain the body and the practice even when enthusiasm has faded and only commitment remains.</p>
<p>The highest expression of the Sixth House is <em>seva</em> — service offered without the need for recognition, the work done because it is needed, not because it is seen. This is the healer in the image: bent over the patient by lamplight in the middle of the night, doing the work that must be done.</p>

<p>The shadow of the Sixth House is the identity built around suffering — the person who has so thoroughly merged with their illness, their difficulties, or their enemies that they would not know who they were without them. There is also the shadow of the service that has become servitude: the care offered so compulsively, so without boundaries, that the carer's own body and soul are depleted.</p>
<p><em>The Vedantic mirror:</em> if the Sixth House is prominent -- a stellium here, or Mars or Saturn powerfully placed -- the invitation is to notice the awareness that witnesses every difficulty without itself being difficult. The illness is real. The enemy is real. The obstacle is real. The awareness in which they all appear has never been ill, has never had an enemy, has never been obstructed. The mongoose faces the cobra. The awareness that watches the mongoose has never been bitten.</p>
<h2>The Sixth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Nature of Service, Health, and Adversity</th></tr>
<tr><td>Mesha</td><td>Adversity faced with courage; a body that needs vigorous movement; service through action</td></tr>
<tr><td>Vrishabha</td><td>Slow-building health challenges; service through beauty and craft; steady discipline</td></tr>
<tr><td>Mithuna</td><td>Mental health as the key arena; service through communication; nervous system sensitivity</td></tr>
<tr><td>Karka</td><td>Digestive and emotional health; service through nourishment; the healer as mother</td></tr>
<tr><td>Simha</td><td>Heart and spine health; service through creative leadership; the noble warrior</td></tr>
<tr><td>Kanya</td><td>The strongest placement — the analyst-healer; precise service; mastery of routine and craft</td></tr>
<tr><td>Tula</td><td>Health through balance; service through fairness; the diplomat who faces conflict gracefully</td></tr>
<tr><td>Vrishchika</td><td>Deep, transformative health crises that forge strength; service through psychological depth</td></tr>
<tr><td>Dhanu</td><td>Health through philosophy and movement; service through teaching; the inspired warrior</td></tr>
<tr><td>Makara</td><td>Bones, teeth, and skin health; service through structure; the enduring disciplinarian</td></tr>
<tr><td>Kumbha</td><td>Service to the collective; health through community; the reformer who faces systemic problems</td></tr>
<tr><td>Meena</td><td>Sensitive health; service through compassion and spiritual practice; the devotional healer</td></tr>
</table>
<h2>Planets in the Sixth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar force applied to service, health, and the overcoming of obstacles. A natural capacity to prevail over adversity. The work ethic is strong. Health is generally good and resilient. Authority in any field of service or healing.</td></tr>
<tr><td>Chandra (Moon)</td><td>Emotional sensitivity can manifest as somatic symptoms -- the body carries what the mind cannot process. Healing others is a natural form of emotional release. The daily work of care is deeply fulfilling.</td></tr>
<tr><td>Mangala (Mars)</td><td>Exceptional physical vitality and the warrior's capacity to overcome obstacles. Excellent for surgery, physical training, or any demanding practical discipline. Service through direct, courageous action.</td></tr>
<tr><td>Budha (Mercury)</td><td>The analyst-healer -- precise, diagnostic, excellent at solving practical problems. Health maintained through careful attention and intelligent routine. Service through communication, education, and the sorting of complex information.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Grace in the territory of difficulty. Obstacles are met with wisdom and are often transformed into gifts. The healer-teacher. Health is generally good; the body recovers quickly. Service as a joyful calling.</td></tr>
<tr><td>Shukra (Venus)</td><td>Service through the creation of beauty and harmony. Health served by pleasure, art, and the body's own enjoyment of life. Relationships in the workplace are important and generally harmonious.</td></tr>
<tr><td>Shani (Saturn)</td><td>Disciplined, sustained service over many years. Health requires consistent attention and routine. The capacity for hard, unglamorous work is extraordinary. Mastery through the willingness to keep showing up.</td></tr>
<tr><td>Rahu</td><td>Unusual health patterns that require unconventional approaches. Service in non-traditional fields. The obstacles are often dramatic and formative. A hunger for mastery that drives exceptional effort.</td></tr>
<tr><td>Ketu</td><td>Detachment from the fruits of service -- the ideal servant who does not need recognition. Intuitive healing gifts. Health may be subtle and difficult to diagnose. Past-life mastery of some form of service or healing.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Identify one difficulty in your life right now — a health challenge, a persistent obstacle, a conflict, a quality in yourself that you resist. Instead of asking <em>how do I get rid of this?</em>, ask: <em>What is this teaching me?</em></p>
<p>Do not force an answer. Sit with the question for several days. The Sixth House teaches that the enemy, properly met, becomes the guru — that the friction which irritates us most is often the friction that is most precisely calibrated to develop the capacity we most need. <em>The mongoose does not flee the cobra. It faces it directly, is bitten, recovers, and is immune.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ<br>ततो युद्धाय युज्यस्व नैवं पापमवाप्स्यसि</span>
<span class="skt-trans"><em>Treating pleasure and pain, gain and loss, victory and defeat as the same — engage in battle. Thus you will not incur evil.</em><br>— Bhagavad Gita 2.38</span>
</div>
<div class="essence-final">The Sixth House is the teaching that the warrior and the healer are the same person — that the capacity to face what is difficult without flinching is the same capacity that makes genuine service possible, and that the obstacles you have been given are precisely the size and shape needed to develop the strength required for your particular path.<br><br><em>Oṃ Ṣaṣṭha Bhavāya Namaha</em></div>` },
  { id:28, name:'Seventh House', sanskrit:'कलत्र', title:'Kalatra · Partnership', numeral:'VII', category:'house', catLabel:'Bhava · House VII of XII', image:'images/houses/seventh-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'⚭',l:'Partnership'},{s:'♎',l:'Natural'},{s:'♀',l:'Karaka'}], keywords:['Partnership','Marriage','Other','Mirror','Contracts','Relationship'], desc:`The Seventh House is the mirror — the place where the self is completed, challenged, and fully known through genuine encounter with another.`, attrs:[{v:'Angular',l:'Type'},{v:'Air',l:'Nature'},{v:'Other',l:'Domain'}], essence:'"The other I meet is the self I have not yet recognised."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>Two figures face each other across a still pool, each offering light — one holds fire, one holds water. Between them floats a lotus, neither fully fire nor water but something made possible by both. Two swans form a heart below. In the corners: a handshake, a couple reflected in a mirror. The temple is visible behind them both — the relationship as the path to the sacred, the other as the site of recognition.</p>
<h2>The Cosmological Principle</h2>
<p>The Seventh House is the house of <em>kalatra</em> — the partner, the spouse, the significant other — but its cosmological meaning is deeper: it is the house of the Other as mirror. In Kashmir Shaivism, the universe itself arises because consciousness requires an object to know itself. Shiva requires Shakti. The absolute requires the relative. The Seventh House is where this cosmic dynamic becomes personal.</p>
<p>Venus (<em>Shukra</em>) is the natural significator of the Seventh House — the planet of <em>rasa</em>, of the savoured quality of relationship, of beauty as a form of knowing. The Seventh House is also the house of the <em>horizon</em> in the chart — the place of genuine encounter with an other, the threshold where the self meets what is not-self and is changed by the meeting.</p>
<h2>Light and Shadow</h2>
<p>The Seventh House at its best is the capacity for genuine relationship — the willingness to be seen, to be changed, to discover oneself through the mirror of genuine encounter. The partner who activates the Seventh House at its highest is not merely a companion but a teacher: the one through whose eyes we see aspects of ourselves we could never have seen alone.</p>

<p>The shadow of the Seventh House is projection — placing onto the partner the qualities (positive or negative) that belong to the self but have not yet been claimed. The partner who seems impossibly wonderful is carrying the person's own unlived potential. The partner who seems impossibly difficult is carrying the person's own unacknowledged shadow.</p>
<p>The deeper work of the Seventh House is always the same: to reclaim what has been projected, to discover that the qualities sought in the other are already present — in seed form, awaiting cultivation — within oneself.</p>
<p><em>The Vedantic mirror:</em> if the Seventh House is prominent -- a stellium here, or Venus powerfully placed -- the invitation is to notice the awareness that is present in both solitude and relationship, unchanged by either. The other is real. The encounter is real. The love that flows between is real. The awareness that witnesses the encounter is not itself in relationship -- it is the ground in which relationship arises. The two birds sit on the same branch. The tree on which they sit is what you are.</p>
<h2>The Seventh House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Partner and Partnership Has This Quality</th></tr>
<tr><td>Mesha</td><td>A bold, pioneering partner; the relationship requires courage</td></tr>
<tr><td>Vrishabha</td><td>A steady, sensory partner; the relationship deepens through shared pleasure</td></tr>
<tr><td>Mithuna</td><td>A communicative, curious partner; the relationship requires intellectual connection</td></tr>
<tr><td>Karka</td><td>A nourishing, feeling partner; the relationship as home</td></tr>
<tr><td>Simha</td><td>A radiant, commanding partner; the relationship requires mutual recognition</td></tr>
<tr><td>Kanya</td><td>A precise, serving partner; the relationship deepens through practical devotion</td></tr>
<tr><td>Tula</td><td>The best placement — a graceful, just partner; the relationship as genuine equality</td></tr>
<tr><td>Vrishchika</td><td>An intense, transformative partner; the relationship as initiation</td></tr>
<tr><td>Dhanu</td><td>A philosophical, expansive partner; the relationship as shared adventure toward meaning</td></tr>
<tr><td>Makara</td><td>A serious, enduring partner; the relationship built through sustained commitment</td></tr>
<tr><td>Kumbha</td><td>An unusual, visionary partner; the relationship in service of something larger</td></tr>
<tr><td>Meena</td><td>A compassionate, permeable partner; the relationship as deep merger</td></tr>
</table>
<h2>Planets in the Seventh House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>A partner of solar authority and presence. The relationship activates questions of ego, identity, and genuine self-expression. The curriculum is maintaining one's own solar centre within the relational field.</td></tr>
<tr><td>Chandra (Moon)</td><td>The inner life is activated through relationship. The partner brings emotional depth and nourishment. The mirror teaching is most explicit here: the other reflects the emotional world back with great precision.</td></tr>
<tr><td>Mangala (Mars)</td><td>A partner of strong will and dynamic energy. The relationship has fire -- passion, sometimes conflict, always aliveness. The curriculum is directing the relational energy toward building rather than burning.</td></tr>
<tr><td>Budha (Mercury)</td><td>A partner who is intellectually stimulating and communicatively agile. The relationship is a dialogue. Mental connection is a genuine requirement. The curriculum is intimacy that goes beyond the exchange of ideas.</td></tr>
<tr><td>Guru (Jupiter)</td><td>A partner of wisdom, generosity, and expansive understanding. The relationship is a source of genuine grace. Marriage often brings significant fortune and growth. The guru may arrive as the partner.</td></tr>
<tr><td>Shukra (Venus)</td><td>Venus in its own house of relationship -- a partner of beauty, grace, and genuine aesthetic sensitivity. The relationship is harmonious and deeply nourishing. Marriage as one of the life's primary blessings.</td></tr>
<tr><td>Shani (Saturn)</td><td>A partner who is serious, reliable, and formative. The relationship is built slowly and tends to endure. Early relationships may be challenging; the partnership that arrives after Saturn's lessons are learned is profoundly sustaining.</td></tr>
<tr><td>Rahu</td><td>An unusual, unconventional, or karmic partner. The relationship is a site of intense growth and sometimes turbulence. The other activates what has been suppressed. A hunger for relationship that must be examined carefully.</td></tr>
<tr><td>Ketu</td><td>Detachment from conventional relationship structures. The partner may carry a quality of otherworldliness or spiritual depth. Past-life connection is often felt strongly. The relationship as a site of release rather than acquisition.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Bring to mind someone in your life — partner, close friend, or difficult person — with whom you have a significant relationship. Identify one quality in them that strongly affects you: something you deeply admire or something that deeply frustrates you.</p>
<p>Now ask honestly: <em>Where does this quality live in me?</em> If you admire it: where is it present in you, perhaps undeveloped, perhaps unacknowledged? If it frustrates you: where does it appear in your own behaviour, perhaps in a different form?</p>
</div>
<div class="skt-verse">
<span class="skt-text">द्वा सुपर्णा सयुजा सखाया</span>
<span class="skt-trans"><em>Two birds, companions always united.</em><br>— Mundaka Upanishad 3.1.1</span>
</div>
<div class="essence-final">The Seventh House is the teaching that you cannot fully know yourself alone — that the other is not an obstacle to your wholeness but its necessary condition, that the mirror of genuine relationship shows you what no amount of solitary introspection can reveal, and that the love you seek in the other is always, in the end, the love of the Self recognising itself.<br><br><em>Oṃ Saptama Bhavāya Namaha</em></div>` },
  { id:29, name:'Eighth House', sanskrit:'मृत्यु', title:'Mrityu · Transformation', numeral:'VIII', category:'house', catLabel:'Bhava · House VIII of XII', image:'images/houses/eighth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'∞',l:'Transformation'},{s:'♏',l:'Natural'},{s:'♄',l:'Karaka'}], keywords:['Death','Rebirth','Hidden','Occult','Inheritance','Depth'], desc:`The Eighth House is the descent — into the underworld of the psyche, into the hidden structures of reality, into the territory that most consciousness avoids.`, attrs:[{v:'Succedent',l:'Type'},{v:'Water',l:'Nature'},{v:'Depth',l:'Domain'}], essence:'"What I am willing to face in the dark determines what I can hold in the light."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A meditating figure sits at the centre of an underground cave, coiled by a great serpent — the <em>kundalini</em> — its hood raised in protection rather than threat. A shaft of light descends from above through rock and root. The reflection in the pool below shows the same figure, inverted — this world and the other, the visible and the hidden, the surface self and the depths. A treasure chest glows in one corner; an ancient coiled shell in the other.</p>
<h2>The Cosmological Principle</h2>
<p>The Eighth House is <em>Mrityu Bhava</em> — the house of death — but death in the Vedic sense includes every genuine transformation: every ending that makes a new beginning possible, every dissolution that reveals what was hidden beneath the form.</p>
<p>Saturn and Mars are the natural significators here, and the combination speaks to the Eighth House's essential teaching: the structures we have built (Saturn) will be dismantled by the force of life itself (Mars), and in that dismantling the hidden gold is revealed. The Eighth House governs what is shared between people — not only inheritance and joint resources but the deeper sharing of vulnerability, of genuine intimacy, of the life-force itself.</p>
<p>In Kashmir Shaivism, <em>tirodhana</em> — concealment — is not the enemy of liberation but its necessary precondition. The soul must forget in order to remember. The seed must die in order to become the tree. The Eighth House is the house of this sacred forgetting and the beginning of the return.</p>
<h2>Light and Shadow</h2>
<p>The Eighth House at its best is the capacity for genuine depth — the willingness to go below the surface, to face what is difficult, to remain present in the territory of genuine transformation. The Eighth House gift is also the capacity for genuine intimacy: the willingness to be known, to allow the boundaries of the separate self to thin enough that real contact becomes possible.</p>

<p>The shadow of the Eighth House is the fear of transformation that keeps the soul circling the entrance to the cave without entering. There is also the shadow of the power that comes from depth knowledge — the tendency to use what is known of others' hidden selves as a form of control rather than service.</p>
<p><em>The Vedantic mirror:</em> if the Eighth House is prominent -- a stellium here, or Saturn or Mars powerfully placed -- the invitation is to notice the awareness that survives every transformation unchanged. The forms dissolve; the awareness remains. What burns in the Eighth House fire is what was never truly real -- the identified self, the ego's structures, the accumulated defences. What cannot burn is what you are. The cave is real. The treasure is real. The awareness that has always been present in both the descent and the return has never been in the cave at all.</p>
<h2>The Eighth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>Transformation and Depth Has This Quality</th></tr>
<tr><td>Mesha</td><td>Transformation through courage and confrontation; sudden changes that galvanise</td></tr>
<tr><td>Vrishabha</td><td>Slow, deep transformation through the body and the senses</td></tr>
<tr><td>Mithuna</td><td>Transformation through understanding; the mind as the primary site of depth</td></tr>
<tr><td>Karka</td><td>Emotional transformation; ancestral healing; the depths are feeling-based</td></tr>
<tr><td>Simha</td><td>Transformation of the ego; the hidden self is magnificent; depth through creativity</td></tr>
<tr><td>Kanya</td><td>Transformation through precise investigation; the depths are analysed and refined</td></tr>
<tr><td>Tula</td><td>Transformation through relationship; the hidden beauty of the shadow</td></tr>
<tr><td>Vrishchika</td><td>The most natural placement — the deepest depths; transformation as identity</td></tr>
<tr><td>Dhanu</td><td>Transformation through philosophy; grace arrives in the territory of death</td></tr>
<tr><td>Makara</td><td>Transformation through sustained endurance; the long passage through the dark</td></tr>
<tr><td>Kumbha</td><td>Collective transformation; the depths as a shared resource</td></tr>
<tr><td>Meena</td><td>Transformation through dissolution; the depths are oceanic and spiritual</td></tr>
</table>
<h2>Planets in the Eighth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar identity forged through transformation and depth. The light that illuminates the underworld. The life involves significant initiatory experiences. Research, depth psychology, and the investigation of hidden power are natural arenas.</td></tr>
<tr><td>Chandra (Moon)</td><td>Deep, private, transformative emotional life. This placement feels everything at maximum depth. The grief that goes all the way down. Extraordinary psychological perception and the capacity to accompany others through their darkest passages.</td></tr>
<tr><td>Mangala (Mars)</td><td>Fearless before transformation. The will turned toward investigation and depth. Surgery, research, and the willingness to cut to the essential. Sexual energy that is intense and transformative.</td></tr>
<tr><td>Budha (Mercury)</td><td>The mind investigates what others avoid. Research, psychology, and the occult as intellectual pursuits. An unusually penetrating analytical intelligence. The voice carries depth that surfaces information others miss.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Grace in the territory of transformation. The philosopher who has descended and returned. Inheritance and joint resources are generally fortunate. The depth is met with wisdom rather than fear.</td></tr>
<tr><td>Shukra (Venus)</td><td>Beauty discovered in the depths. A profound capacity for intimacy and genuine vulnerability. Resources through marriage or inheritance. The aesthetic sensibility extends into the hidden and the transformative.</td></tr>
<tr><td>Shani (Saturn)</td><td>The long, patient passage through the underworld. Transformation requires sustained endurance. Longevity is often indicated. The wisdom of the one who has faced the deepest difficulty and been refined by it.</td></tr>
<tr><td>Rahu</td><td>Intense fascination with the hidden, the occult, and the transgressive. The life involves dramatic transformations. A hunger for depth that can become consuming. Unusual inheritance or joint resource situations.</td></tr>
<tr><td>Ketu</td><td>Extraordinary capacity for detachment from what is being transformed. Past-life familiarity with depth and occult knowledge. Spiritual gifts that surface through the territory of loss and dissolution.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Bring to mind something that ended — a relationship, a phase of life, a version of yourself — that at the time felt like loss but which, with time, you can see was also a beginning. Hold both the grief of the ending and the gift of what became possible because of it.</p>
<p>Ask: <em>What was revealed when that form dissolved?</em> What became visible about yourself, about life, about what truly matters — that was hidden while the old form remained intact? <em>This is the Eighth House teaching: the cave is not the destination, but without entering it, the treasure cannot be found.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">असतो मा सद्गमय। तमसो मा ज्योतिर्गमय। मृत्योर्मामृतं गमय।</span>
<span class="skt-trans"><em>From the unreal, lead me to the real. From darkness, lead me to light. From death, lead me to immortality.</em><br>— Brihadaranyaka Upanishad 1.3.28</span>
</div>
<div class="essence-final">The Eighth House is the teaching that what you most fear losing is never what you most essentially are — that the self that survives every genuine transformation is the same self that was present before the first one, and that the gold at the bottom of the cave has been waiting there, patiently, through every descent you have made.<br><br><em>Oṃ Aṣṭama Bhavāya Namaha</em></div>` },
  { id:30, name:'Ninth House', sanskrit:'धर्म', title:'Dharma · Philosophy', numeral:'IX', category:'house', catLabel:'Bhava · House IX of XII', image:'images/houses/ninth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'☸',l:'Dharma'},{s:'♐',l:'Natural'},{s:'♃',l:'Karaka'}], keywords:['Dharma','Teacher','Philosophy','Grace','Long Travel','Higher Mind'], desc:`The Ninth House is the house of the teacher and the teaching — where meaning arrives, where the individual life is placed in its largest context.`, attrs:[{v:'Cadent',l:'Type'},{v:'Fire',l:'Nature'},{v:'Wisdom',l:'Domain'}], essence:'"Grace is not earned. It arrives when the heart is large enough to receive it."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A teacher sits beneath a great tree at dusk, one hand pointing toward a blazing star, a circle of students gathered around in rapt attention. A pilgrim bows in reverence in the upper corner, the road stretching to the horizon behind them. A white horse grazes freely nearby — the classical symbol of the unfettered philosophical mind. The Milky Way streams overhead, the cosmic context in which all teaching occurs.</p>
<h2>The Cosmological Principle</h2>
<p>The Ninth House is <em>Dharma Bhava</em> — the house of right action, cosmic law, the teacher, and the father. But its deepest meaning is grace: the moment when the individual life is placed in its cosmic context and the soul understands, perhaps for the first time, that it has never been alone.</p>
<p>Jupiter is the natural significator of the Ninth House — the <em>Guru</em>, the planet through whom divine understanding reaches the embodied soul. The Ninth House is the most auspicious house in the chart: the house of <em>bhagya</em> (fortune), of the teacher who arrives at exactly the right moment, of the philosophy that reorganises everything.</p>
<p>In Kashmir Shaivism, <em>anugraha</em> — grace — is the final and most important of Shiva's five acts. After concealment comes recognition; after the long journey of forgetting comes the sudden, unmistakeable remembering. The Ninth House is where this grace enters the chart.</p>
<h2>Light and Shadow</h2>
<p>The Ninth House at its best is the capacity for genuine faith — not belief as an intellectual position, but faith as the lived orientation toward meaning, the willingness to follow the star even when the path is not yet visible. The Ninth House gift is also the natural teacher: the one who can take understanding and give it a form that allows others to receive it.</p>

<p>The shadow of the Ninth House is the map mistaken for the territory — the accumulation of philosophical frameworks that substitute for genuine experience, the religious certainty that has calcified from living faith into dead doctrine. There is also the father-wound that can operate here: the absent, harsh, or idealized father whose image shapes the person's relationship to all authority and to the divine itself.</p>
<p><em>The Vedantic mirror:</em> if the Ninth House is prominent -- a stellium here, or Jupiter powerfully placed -- the invitation is to notice the awareness that receives every teaching without itself needing to be taught. Grace arrives. Understanding reorganises everything. The star becomes visible. And the awareness that received the grace, that held the understanding, that saw the star -- was already complete before the teaching arrived. The guru points. What the finger points at has been present all along.</p>
<h2>The Ninth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Philosophy and Teacher Has This Quality</th></tr>
<tr><td>Mesha</td><td>A philosophy of courage and action; the teacher as warrior</td></tr>
<tr><td>Vrishabha</td><td>A philosophy rooted in beauty and the sacred earth; the teacher as cultivator</td></tr>
<tr><td>Mithuna</td><td>A philosophy of dialogue and multiple perspectives; the teacher as translator</td></tr>
<tr><td>Karka</td><td>A philosophy of feeling and nourishment; the teacher as mother</td></tr>
<tr><td>Simha</td><td>A philosophy of sovereignty and self-expression; the teacher as king</td></tr>
<tr><td>Kanya</td><td>A philosophy of precision and practice; the teacher as craftsperson</td></tr>
<tr><td>Tula</td><td>A philosophy of beauty and justice; the teacher as diplomat</td></tr>
<tr><td>Vrishchika</td><td>A philosophy earned through initiation; the teacher as shaman</td></tr>
<tr><td>Dhanu</td><td>The best placement — the great philosopher-teacher; expansive, joyful wisdom</td></tr>
<tr><td>Makara</td><td>A philosophy of endurance and cosmic law; the teacher as elder</td></tr>
<tr><td>Kumbha</td><td>A philosophy of collective liberation; the teaching belongs to everyone</td></tr>
<tr><td>Meena</td><td>A philosophy of dissolution and grace; the teacher as mystic</td></tr>
</table>
<h2>Planets in the Ninth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar identity through philosophy, teaching, and the search for the largest possible context. The father or guru is a significant figure. Dharma is carried with conviction. A natural authority in matters of wisdom and higher principle.</td></tr>
<tr><td>Chandra (Moon)</td><td>Emotional fulfilment through meaning and teaching. Moved by philosophy and the encounter with other ways of seeing. The teacher may carry a quality of the mother. Pilgrimage and long journeys as deeply nourishing experiences.</td></tr>
<tr><td>Mangala (Mars)</td><td>The philosophical warrior -- beliefs held with fierce conviction and the courage to act on them. The teacher who will not compromise. Long journeys that require courage. A capacity to fight for dharma.</td></tr>
<tr><td>Budha (Mercury)</td><td>Philosophy as living dialogue. Multiple belief systems held simultaneously. The teacher as translator. Writing and teaching as the natural expression of the philosophical life. Long journeys of the mind.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Jupiter's own house -- the great philosopher-teacher. Profound and genuine wisdom. An extraordinary relationship with the guru. Long journeys that transform. Grace arrives readily and abundantly in this life.</td></tr>
<tr><td>Shukra (Venus)</td><td>Philosophy of beauty and grace. The teacher as artist. Pilgrimage through beautiful places. A dharmic path that runs through aesthetic and relational intelligence. The beloved as guru.</td></tr>
<tr><td>Shani (Saturn)</td><td>Philosophy earned through sustained trial. The elder's wisdom. The teaching arrived at through genuine difficulty and the willingness to be changed by it. Dharma expressed through discipline and authentic commitment.</td></tr>
<tr><td>Rahu</td><td>An unconventional or foreign philosophical framework. The teacher who challenges all assumptions. Long journeys to unfamiliar places. A hunger for meaning that drives the person beyond the familiar into genuinely new territory.</td></tr>
<tr><td>Ketu</td><td>Detachment from formal philosophical systems. Wisdom that arrives directly, bypassing doctrine. Past-life philosophical depth that resurfaces. The spiritual path is lived rather than studied. The teaching cannot be fully articulated.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Recall the teacher — in whatever form they arrived: a person, a book, a moment of sudden understanding, a crisis that reorganised everything — who most shaped your understanding of what life is for. What did they give you that you could not have given yourself?</p>
<p>Now ask: <em>What understanding is trying to arrive in my life right now?</em> What star is pointing toward something you have not yet allowed yourself to follow? The Ninth House is always asking: <em>what is the next genuine step toward your own deepest understanding?</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः<br>गुरुः साक्षात् परं ब्रह्म तस्मै श्री गुरवे नमः</span>
<span class="skt-trans"><em>The Guru is Brahma, the Guru is Vishnu, the Guru is the great Lord Shiva. The Guru is verily the supreme Brahman itself — to that Guru I bow.</em><br>— Guru Gita</span>
</div>
<div class="essence-final">The Ninth House is the teaching that grace is not a reward for good behaviour but the nature of reality itself — that the star has always been visible to those who looked up, that the teacher arrives precisely when the student is ready, and that the philosophy you live by is not merely a set of ideas but the lens through which the entire universe is seen.<br><br><em>Oṃ Navama Bhavāya Namaha</em></div>` },
  { id:31, name:'Tenth House', sanskrit:'कर्म', title:'Karma · Vocation', numeral:'X', category:'house', catLabel:'Bhava · House X of XII', image:'images/houses/tenth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'△',l:'Zenith'},{s:'♑',l:'Natural'},{s:'♄',l:'Karaka'}], keywords:['Career','Reputation','Father','Authority','Public Life','Contribution'], desc:`The Tenth House is the zenith — the highest point of the chart, the most visible expression of a life fully offered to the world.`, attrs:[{v:'Angular',l:'Type'},{v:'Earth',l:'Nature'},{v:'Vocation',l:'Domain'}], essence:'"My work in the world is my most visible act of worship."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A dancer in saffron and gold stands at solar noon on a great mandala platform, arms raised toward the blazing sun, the entire city visible below and behind her. Birds take flight from her outstretched hands. Two medallions in the upper corners show the craftsperson and the statesperson — the two faces of the Tenth House: the work done in devotion and the work done in the public eye. She is not performing. She is fulfilling.</p>
<h2>The Cosmological Principle</h2>
<p>The Tenth House is <em>Karma Bhava</em> — the house of action, of vocation, of the highest contribution the soul has come to make in this lifetime. It is the most visible point in the chart: the Midheaven (<em>Madhya Lagna</em>), the place where the individual meets the world in its most public and consequential dimension.</p>
<p>Saturn is the natural significator of the Tenth House — not the limiting Saturn but the Saturn of earned authority, of the structure built through years of sustained effort, of the reputation that is identical with the work. The Sun is also powerfully connected here: the Tenth House is where the <em>Atma</em> expresses itself in the world.</p>
<p>The Bhagavad Gita's central teaching is the teaching of the Tenth House: <em>nishkama karma</em> — action without attachment to results. The work done as an offering, without keeping score, without anxiety about outcome. This is not indifference to the work — it is total commitment to the work freed from the ego's agenda.</p>
<h2>Light and Shadow</h2>
<p>The Tenth House at its best is the capacity for genuine vocation — the sense of being exactly in the right place, doing exactly the right work, in service of something larger than personal ambition. This is not always the most prestigious or well-paid work; it is the work that the soul recognises as its own, the contribution that only this person, with this particular combination of gifts and wounds and understanding, can make.</p>

<p>The shadow of the Tenth House is the career that has swallowed the person who was supposed to be living it — the achievement that has become more real than the achiever, the reputation that has become a prison of expectations. There is also the father-wound that can operate through the Tenth: the need to succeed that is actually the need to be finally, fully approved of by the one whose approval was withheld.</p>
<p><em>The Vedantic mirror:</em> if the Tenth House is prominent -- a stellium here, or Saturn or the Sun powerfully placed -- the invitation is to notice the awareness that witnesses the entire arc of the career without itself having a career. The work is real. The contribution is real. The reputation is real. The awareness in which all of this appears has never needed to achieve anything to justify its existence. The dancer fulfils herself. The awareness that watches her dance was already fulfilled before the music began.</p>
<h2>The Tenth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>The Vocation and Public Self Has This Quality</th></tr>
<tr><td>Mesha</td><td>A career of courage and pioneering; the public self is bold and direct</td></tr>
<tr><td>Vrishabha</td><td>A career of beauty and endurance; the public self is steady and reliable</td></tr>
<tr><td>Mithuna</td><td>A career of communication and connection; the public self is versatile and quick</td></tr>
<tr><td>Karka</td><td>A career of nourishment and care; the public self is warm and protective</td></tr>
<tr><td>Simha</td><td>A career of leadership and radiance; the public self commands natural attention</td></tr>
<tr><td>Kanya</td><td>A career of skill and service; the public self is precise and helpful</td></tr>
<tr><td>Tula</td><td>A career of beauty and justice; the public self is graceful and fair</td></tr>
<tr><td>Vrishchika</td><td>A career of depth and transformation; the public self carries earned authority</td></tr>
<tr><td>Dhanu</td><td>A career of teaching and philosophy; the public self is expansive and inspiring</td></tr>
<tr><td>Makara</td><td>The best placement — the career of genuine, lasting achievement; earned authority</td></tr>
<tr><td>Kumbha</td><td>A career of innovation and collective service; the public self is visionary</td></tr>
<tr><td>Meena</td><td>A career of inspired offering; the public self is compassionate and artistic</td></tr>
</table>
<h2>Planets in the Tenth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar force at the zenith of the chart -- a powerful indicator of public success and recognition. Leadership is the natural vocation. The father or authority figures are formative. The career must express the authentic self or it will not work.</td></tr>
<tr><td>Chandra (Moon)</td><td>The emotional life is lived in public -- often without choosing to be. The career carries emotional significance and fluctuates with the inner tides. Public roles in care, nourishment, or the arts. Deeply beloved by the public when the work is genuine.</td></tr>
<tr><td>Mangala (Mars)</td><td>Dynamic, courageous professional presence. Rises through direct action and competitive excellence. Surgery, engineering, the military, or any field requiring decisive force. The career is a battlefield that develops genuine strength.</td></tr>
<tr><td>Budha (Mercury)</td><td>Career built on intelligence, communication, and precise skill. Writing, media, education, technology, or commerce. The mind is the primary professional instrument. Success through versatility and the capacity to learn continuously.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Career in teaching, philosophy, law, or any field of higher principle. Natural authority that inspires rather than commands. The reputation is for genuine wisdom and generosity. Career expansion comes through the quality of understanding.</td></tr>
<tr><td>Shukra (Venus)</td><td>Career in the arts, beauty, diplomacy, or any field of aesthetic and relational intelligence. A reputation for grace and refinement. Success through genuine charm and the capacity to bring people together around something beautiful.</td></tr>
<tr><td>Shani (Saturn)</td><td>Saturn's own house -- the career of genuine, lasting achievement built over decades. Slow rise; extraordinary endurance; a reputation that outlasts the person. The work becomes a form of devotional practice.</td></tr>
<tr><td>Rahu</td><td>Unusual, unconventional, or rapidly rising career. Strong public ambition and the desire to achieve at scale. The career is a site of intense growth and sometimes dramatic reversals. An ability to read and shape public opinion.</td></tr>
<tr><td>Ketu</td><td>Detachment from career as a source of identity. The work is done with skill and then released. Past-life professional mastery that surfaces naturally. A career that does not fit conventional categories but carries genuine spiritual authority.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Ask yourself: if I had no need for money, status, or approval — if all practical considerations were met — what work would I do? What contribution would I make simply because it needed to be made and I was the one who could make it?</p>
<p>Now ask the harder question: <em>How much of what I currently do is that work, and how much is the substitute I settled for?</em> The Tenth House does not ask you to be practical or impractical. It asks you to be honest about what you are actually here to do.</p>
</div>
<div class="skt-verse">
<span class="skt-text">कर्मण्येवाधिकारस्ते मा फलेषु कदाचन</span>
<span class="skt-trans"><em>Your right is to action alone; never to its fruits.</em><br>— Bhagavad Gita 2.47</span>
</div>
<div class="essence-final">The Tenth House is the teaching that the highest work is the work done in full consciousness of what it is for — not for recognition, not for security, but because the world requires this particular offering and you are the one who can give it. The dancer at noon does not perform for the crowd. She dances because the sun is shining and the music is playing and to dance is the only true response.<br><br><em>Oṃ Daśama Bhavāya Namaha</em></div>` },
  { id:32, name:'Eleventh House', sanskrit:'लाभ', title:'Labha · Gains', numeral:'XI', category:'house', catLabel:'Bhava · House XI of XII', image:'images/houses/eleventh-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'⋈',l:'Community'},{s:'♒',l:'Natural'},{s:'♃',l:'Karaka'}], keywords:['Gains','Community','Friends','Aspirations','Income','Network'], desc:`The Eleventh House is the house of the collective dream — what is gained when individual effort joins the larger flow of social and material abundance.`, attrs:[{v:'Succedent',l:'Type'},{v:'Air',l:'Nature'},{v:'Gains',l:'Domain'}], essence:'"I am enriched by what I give to the whole."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A figure at the centre of a vast gathering raises a lamp — and from it, golden threads of light connect to every person in the crowd, each holding their own light, the whole forming a constellation of interconnected stars. A visionary points toward the horizon from a hilltop. A hand pours coins into an overflowing vessel. The image is entirely about connection — the realisation that the individual flame and the collective light are not separate.</p>
<h2>The Cosmological Principle</h2>
<p>The Eleventh House is <em>Labha Bhava</em> — the house of gains, of the fulfilment of desires, of the community and network through which the soul realises its aspirations. It is the house furthest from the individual self in the upward arc of the chart, the place where the personal vision (<em>Tenth House</em>) meets the collective field that will either receive or resist it.</p>
<p>Jupiter is the natural significator here — the planet of expansion, of the network of understanding that connects minds across time and space. The Eleventh House governs the <em>sangha</em> — the community of those who share the same vision, the network of allies and friends through whom the larger work becomes possible.</p>
<p>In Kashmir Shaivism, the recognition of the universal Self does not diminish the individual — it expands the individual into the universal. The Eleventh House is where this expansion becomes social, practical, and collective: the point at which the personal vision becomes a shared one.</p>
<h2>Light and Shadow</h2>
<p>The Eleventh House at its best is the capacity for genuine community — not the network maintained for strategic advantage, but the circle of those who genuinely recognise each other, who are made more themselves by their association, who build something together that none could build alone.</p>

<p>The shadow of the Eleventh House is the network as substitute for genuine connection — the accumulation of contacts, followers, and allies that provides the appearance of community without its substance. There is also the shadow of the group that has become a closed system, the community that has calcified from a living organism into an ideology.</p>
<p><em>The Vedantic mirror:</em> if the Eleventh House is prominent -- a stellium here, or Jupiter powerfully placed -- the invitation is to notice the awareness that includes the community without belonging to any particular group. The sangha is real. The collective vision is real. The network of lights is real. The awareness in which the entire constellation appears is not itself one of the lights -- it is the space in which all the lights shine. You are not in the network. The network arises in you.</p>
<h2>The Eleventh House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>Community and Gains Have This Quality</th></tr>
<tr><td>Mesha</td><td>Gains through bold action; a community of pioneers and warriors</td></tr>
<tr><td>Vrishabha</td><td>Gains that accumulate steadily; a community of artists and builders</td></tr>
<tr><td>Mithuna</td><td>Gains through communication and networks; a community of thinkers</td></tr>
<tr><td>Karka</td><td>Community as extended family; gains through emotional connection</td></tr>
<tr><td>Simha</td><td>Gains through creative leadership; a community that orbits the person's light</td></tr>
<tr><td>Kanya</td><td>Gains through skilled service; a community of craftspeople and healers</td></tr>
<tr><td>Tula</td><td>Gains through beauty and fairness; a community built on shared aesthetic values</td></tr>
<tr><td>Vrishchika</td><td>Gains through depth and transformation; a community forged through shared initiation</td></tr>
<tr><td>Dhanu</td><td>Gains through generosity and teaching; a community of seekers</td></tr>
<tr><td>Makara</td><td>Gains through sustained effort; a community built over decades</td></tr>
<tr><td>Kumbha</td><td>The best placement — gains through collective vision; the natural community builder</td></tr>
<tr><td>Meena</td><td>Gains through inspired offering; a community of the spiritually attuned</td></tr>
</table>
<h2>Planets in the Eleventh House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar authority expressed through leadership of communities and networks. Gains through the power of personal presence. Friends in positions of authority. The aspirations are large and the capacity to realise them through genuine character is strong.</td></tr>
<tr><td>Chandra (Moon)</td><td>Emotional nourishment through community and collective purpose. Most alive when part of something larger than the personal. The friend group is like family. Gains fluctuate but tend to arrive through genuine connection rather than strategy.</td></tr>
<tr><td>Mangala (Mars)</td><td>Gains through bold, courageous action in the collective sphere. Friends who are warriors and pioneers. Competitive energy directed toward collective goals. The community is activated and energised by this presence.</td></tr>
<tr><td>Budha (Mercury)</td><td>Networks of intelligent friends; gains through communication and ideas at scale. The natural networker who connects people and information. Community built around shared intellectual curiosity.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Great gains through genuine generosity -- the more that is given to the collective, the more returns. A community of wisdom and mutual growth. Friends who are teachers. The aspirations are noble and tend to be fulfilled.</td></tr>
<tr><td>Shukra (Venus)</td><td>Gains through beauty, relationship, and aesthetic intelligence. A community of artists and lovers of beauty. Friends who bring genuine pleasure and grace. Financial gains through Venusian fields.</td></tr>
<tr><td>Shani (Saturn)</td><td>Gains that arrive slowly and remain. A community built through decades of sustained commitment. Friends of genuine loyalty and depth. The elder in the group. The long-term vision that others eventually come to share.</td></tr>
<tr><td>Rahu</td><td>Unusual gains through unconventional networks. A fascination with collective movements and social change. The community is large, diverse, and sometimes difficult to hold together. Ambition for influence at scale.</td></tr>
<tr><td>Ketu</td><td>Detachment from gains even while they arrive. The community recognises this person's spiritual depth and is drawn to it. Past-life collective experience that informs the current life's communal intelligence. Gains through non-attachment.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Bring to mind the three people who most genuinely support your deepest vision — not your comfort, not your habits, but the truest expression of what you are here to do. Feel what it is like to be known and supported in that specific way.</p>
<p>Now ask: <em>Am I that person for others? Do I offer that quality of support — the support that sees the other's deepest possibility rather than their current limitation?</em> The Eleventh House asks not only what you receive from the collective but what you bring to it.</p>
</div>
<div class="skt-verse">
<span class="skt-text">सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः</span>
<span class="skt-trans"><em>May all beings be happy; may all be free from suffering.</em><br>— Classical Sanskrit verse</span>
</div>
<div class="essence-final">The Eleventh House is the teaching that no vision can be fully realised alone — that the light you carry is made brighter, not diminished, by being held in a network of other lights, and that the community you build around your deepest purpose is itself one of the most significant things you will create in this lifetime.<br><br><em>Oṃ Ekādaśa Bhavāya Namaha</em></div>` },
  { id:33, name:'Twelfth House', sanskrit:'मोक्ष', title:'Moksha · Liberation', numeral:'XII', category:'house', catLabel:'Bhava · House XII of XII', image:'images/houses/twelfth-house.jpg', cc:'#3a6bc8', cg:'rgba(58,107,200,.12)', glyphs:[{s:'∿',l:'Liberation'},{s:'♓',l:'Natural'},{s:'♄',l:'Karaka'}], keywords:['Liberation','Solitude','Sleep','Foreign','Dissolution','Moksha'], desc:`The Twelfth House is the last house — the dissolution of all that was built, the return to the source, the place where the boundary between self and infinite grows thin enough to pass through.`, attrs:[{v:'Cadent',l:'Type'},{v:'Water',l:'Nature'},{v:'Liberation',l:'Domain'}], essence:'"What I release with love returns as grace."', illuminate:`<h2>The Image -- A Reading of Symbols</h2>
<p>A figure of pure light walks into the ocean at dawn — the individual dissolving into the infinite, the body becoming indistinguishable from the water and the light. Footprints remain on the shore behind. A flame burns in cupped hands in one corner; a lotus floats on still water in the other. The image holds the paradox of the Twelfth House perfectly: the ending that is not an ending, the loss that is not a loss, the dissolution that reveals what was always already present beneath the form.</p>
<h2>The Cosmological Principle</h2>
<p>The Twelfth House is <em>Vyaya Bhava</em> — the house of expenditure, of loss, of what is given away. But its highest name is <em>Moksha Bhava</em> — the house of liberation. Here, at the end of the chart's cycle, what is released is not wealth or status or relationship but the fundamental identification with the separate self.</p>
<p>Saturn is the natural significator here — but this is the Saturn of the final renunciation, the recognition that what was built through the entire chart was always in service of something that cannot be built: the recognition of the Self that has been present throughout, unchanged by every gain and every loss.</p>
<p>In Kashmir Shaivism, <em>pratyabhijna</em> — recognition — is the Twelfth House teaching applied to consciousness itself: the moment when the individual awareness recognises that it was never separate from the universal awareness, that the apparent dissolution of the personal is the revelation of the impersonal that was always already its ground.</p>
<h2>Light and Shadow</h2>
<p>The Twelfth House at its best is the capacity for genuine surrender — not the surrender of defeat but the surrender of the swimmer who stops fighting the current and discovers that the water was always carrying them. The Twelfth House is also the house of the great invisible work: the prayer, the meditation, the art made in solitude, the service rendered anonymously — all the offerings made without audience that are often the most powerful work of a life.</p>

<p>The shadow of the Twelfth House is the confusion of spiritual dissolution with psychological escape — using the language of surrender to avoid the responsibilities of embodied life, using mystical non-attachment as a defence against genuine feeling and relationship. There is also the Twelfth House shadow of unconscious self-undoing: the pattern of loss that repeats itself until its meaning is understood.</p>
<p><em>The Vedantic mirror:</em> if the Twelfth House is prominent -- a stellium here, or Saturn powerfully placed -- the invitation is to notice that what dissolves in the Twelfth House was never the Self. The forms release. The identifications loosen. The boundaries thin. And the awareness that witnesses this dissolution has not itself dissolved -- it was never a form to begin with. The figure walks into the ocean. The awareness that watches was never on the shore.</p>
<h2>The Twelfth House in the Twelve Signs</h2>
<table class="ptable">
<tr><th>Sign Here</th><th>Liberation and the Inner Life Has This Quality</th></tr>
<tr><td>Mesha</td><td>Liberation through courageous surrender; the inner life is a battlefield become a temple</td></tr>
<tr><td>Vrishabha</td><td>Liberation through the body; the inner life is sensory and earthy</td></tr>
<tr><td>Mithuna</td><td>Liberation through understanding; the inner life is rich with inner dialogue</td></tr>
<tr><td>Karka</td><td>Liberation through emotional surrender; the inner life is oceanic</td></tr>
<tr><td>Simha</td><td>Liberation through the dissolution of the ego's magnificence into the Self's</td></tr>
<tr><td>Kanya</td><td>Liberation through the refinement of the inner instrument; meditation as craft</td></tr>
<tr><td>Tula</td><td>Liberation through beauty; the inner life is aesthetic and relational</td></tr>
<tr><td>Vrishchika</td><td>Liberation through the complete dissolution of what is hidden; the mystic path</td></tr>
<tr><td>Dhanu</td><td>Liberation through the final arrival at what philosophy has been pointing toward</td></tr>
<tr><td>Makara</td><td>Liberation through the final renunciation of what has been so carefully built</td></tr>
<tr><td>Kumbha</td><td>Liberation through dissolution into the collective; the individual as the universal</td></tr>
<tr><td>Meena</td><td>The most natural placement — the mystic born for dissolution; liberation as homecoming</td></tr>
</table>
<h2>Planets in the Twelfth House</h2>
<table class="ptable"><tr><th>Planet</th><th>How It Expresses Here</th></tr>
<tr><td>Surya (Sun)</td><td>Solar identity expressed through the inner life, spiritual practice, and the invisible work. The light burns in private. Foreign lands or retreat may be significant. The curriculum is finding the authentic self beneath all public roles.</td></tr>
<tr><td>Chandra (Moon)</td><td>The emotional life is hidden, vast, and tends toward the mystical. Dreams are significant and vivid. Solitude is genuinely necessary. The inner world is richer than the outer, and this richness must be honoured.</td></tr>
<tr><td>Mangala (Mars)</td><td>The will directed toward spiritual practice and the invisible work. Service rendered anonymously. Foreign lands may be significant. The warrior energy is most powerful when directed toward inner rather than outer battles.</td></tr>
<tr><td>Budha (Mercury)</td><td>The mind turned toward the interior. A rich private intellectual life. Contemplative practice using intelligence as its primary instrument. Writing that emerges from deep solitude. The mind that dissolves itself through inquiry.</td></tr>
<tr><td>Guru (Jupiter)</td><td>Grace flowing from the invisible realm. Spiritual practice is deeply fruitful. Retreat and solitude bring genuine wisdom. The teacher may arrive through dreams or inner guidance. Liberation is the life's natural horizon.</td></tr>
<tr><td>Shukra (Venus)</td><td>Beauty found in solitude, in the sacred, and in the invisible. The spiritual life has an aesthetic quality. Retreat into beauty as a form of practice. Resources may flow through foreign connections or hidden channels.</td></tr>
<tr><td>Shani (Saturn)</td><td>Disciplined, sustained spiritual practice over many years. The invisible work of building inner structure. Solitude is not chosen but accepted and ultimately embraced. The great renunciation that reveals what cannot be renounced.</td></tr>
<tr><td>Rahu</td><td>Fascination with the mystical, the foreign, and the dissolving. Sleep and dream life may be unusually vivid or disturbed. The hunger for liberation that drives the person toward genuine practice. Foreign lands as sites of intense experience.</td></tr>
<tr><td>Ketu</td><td>Ketu's most natural placement -- detachment, spiritual depth, and the capacity for genuine liberation. Past-life spiritual practice that surfaces immediately. The invisible world is more real than the visible. Moksha as the life's evident direction.</td></tr>
</table>
<h2>The Practice</h2>
<div class="practice-box">
<p>Sit quietly. Allow the attention to rest — not on any object, not on any thought, not on any sensation in particular — simply rest. When a thought arises, do not follow it. Do not suppress it. Simply allow it to arise and pass, like a wave on the surface of the ocean that is the awareness itself.</p>
<p>Rest in this way for as long as you can. Notice: does the awareness diminish when no thought is being followed? Or does it remain — full, present, and somehow <em>relieved</em> of the burden of content? <em>This restfulness is the Twelfth House at its deepest: the awareness at rest in its own nature, which is not emptiness but the fullness that precedes all form.</em></p>
</div>
<div class="skt-verse">
<span class="skt-text">अहं ब्रह्मास्मि</span>
<span class="skt-trans"><em>I am Brahman.</em><br>— Brihadaranyaka Upanishad 1.4.10</span>
</div>
<div class="essence-final">The Twelfth House is the teaching that what you have been all along is what you have been searching for — that the footprints on the shore are not the evidence of loss but of a journey completed, and that the figure walking into the light is not disappearing but arriving, at last, at the home that was never anywhere else but here.<br><br><em>Oṃ Dvādaśa Bhavāya Namaha</em></div>` }
];
