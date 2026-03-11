const controversiesData = [
    {
        year: "2013",
        title: "The Spot-Fixing Scandal",
        desc: "One of the darkest chapters in IPL history, leading to the arrest of three Rajasthan Royals players (including Sreesanth) and a two-season ban for Chennai Super Kings and Rajasthan Royals.",
        image: "images/fixing.png",
        alt: "Three cricket players walking in shadows, representing the 2013 IPL spot-fixing corruption scandal",
        category: "scandal",
        story: "In a stunning midnight raid, Delhi Police arrested three Rajasthan Royals players: Sreesanth, Ajit Chandila, and Ankeet Chavan on charges of spot-fixing. The fallout was immense, reaching the highest echelons of the BCCI. The Supreme Court eventually intervened, ordering N. Srinivasan to step down and banning both Chennai Super Kings and Rajasthan Royals for two years (2016-2017) after team officials were found involved in illegal betting."
    },
    {
        year: "2010",
        title: "The Sacking of Lalit Modi",
        desc: "The mastermind and founder of the IPL, Lalit Modi, was suspended and eventually banned for life by the BCCI over shocking allegations of financial irregularities and bid-rigging.",
        image: "images/modi.png",
        alt: "An executive in a suit walking away in shadows as stadium lights glare from behind representing Lalit Modi",
        category: "scandal",
        story: "Lalit Modi created the multi-billion dollar juggernaut that is the IPL. However, just hours after the conclusion of the 2010 IPL Final, the BCCI suspended him. He was accused of massive financial misconduct, including bid-rigging during the addition of the Kochi and Pune franchises, and holding undisclosed stakes in teams. Modi fled to London, claiming threats to his life, and in 2013, a BCCI disciplinary committee found him guilty of 8 charges of indiscipline and financial irregularities, banning him from cricket for life."
    },
    {
        year: "2008",
        title: "Slapgate: Harbhajan vs Sreesanth",
        desc: "In the inaugural season, Mumbai Indians captain Harbhajan Singh allegedly slapped Kings XI Punjab pacer S. Sreesanth after a match, leaving him in tears on live television.",
        image: "images/slapgate.png",
        alt: "A crying cricket player holding his face while his teammates try to console him after being slapped",
        category: "pvp",
        story: "The incident that showed the IPL wasn't just friendly franchise cricket. After a heated match, cameras caught Sreesanth crying bitterly on the field. It emerged that his national teammate, Harbhajan Singh, had slapped him during the post-match handshakes. Harbhajan was banned for the remainder of the inaugural season and lost his entire salary, setting a strict precedent for player conduct in the new league."
    },
    {
        year: "2019",
        title: "MS Dhoni's On-Field Outburst",
        desc: "In a highly uncharacteristic move, 'Captain Cool' MS Dhoni stormed onto the field from the dugout to fiercely argue with the umpires after a contentious no-ball decision was overturned.",
        image: "images/dhoni.png",
        alt: "MS Dhoni standing angrily on the pitch arguing with umpires over a no-ball decision",
        category: "umpire",
        story: "In a tense final over against Rajasthan Royals, a high full toss was initially called a no-ball by the straight umpire, but the square-leg umpire overruled it. Watching from the dugout, MS Dhoni—famous for his icy calm demeanor—lost his cool, walked onto the pitch, and engaged in a furious argument with the umpires. The unprecedented sight of a captain storming the field during play shocked the cricketing world, resulting in a 50% match fee fine for Dhoni."
    },
    {
        year: "2019",
        title: "Ashwin 'Mankads' Buttler",
        desc: "Kings XI Punjab captain R. Ashwin controversially ran out Rajasthan's Jos Buttler at the non-striker's end before bowling the ball, sparking a massive debate about the 'Spirit of Cricket'.",
        image: "images/mankad.png",
        alt: "A bowler stopping mid-stride to remove the bails to run out the non-striker batsman",
        category: "umpire",
        story: "Jos Buttler was in destructive form when R. Ashwin stopped in his delivery stride and removed the bails, running Buttler out for backing up too far. While completely legal under the laws of cricket, the dismissal (informally known as a 'Mankad') triggered a massive global debate about the subjective 'Spirit of Cricket'. It polarized fans and players alike, cementing Ashwin's reputation as a ruthless tactician."
    },
    {
        year: "2013 & 2023",
        title: "Kohli vs Gambhir: The Royal Spat",
        desc: "Two of India's most aggressive cricketers, Virat Kohli and Gautam Gambhir, engaged in ugly on-field altercations spanning a decade, cementing one of the IPL's most fierce rivalries.",
        image: "images/kohli.png",
        alt: "Virat Kohli and Gautam Gambhir aggressively shouting at each other on the cricket pitch",
        category: "pvp",
        story: "In 2013, KKR captain Gautam Gambhir and RCB's Virat Kohli had to be physically separated after a verbal barrage following Kohli's dismissal. A decade later in 2023, history repeated itself in Lucknow. After a tense match involving Naveen-ul-Haq, Gambhir (now LSG's mentor) and Kohli engaged in another explosive shouting match on the field, resulting in 100% match fee fines for both and proving that this Delhi rivalry had not cooled down."
    },
    {
        year: "2024",
        title: "The Return of Hardik Pandya",
        desc: "Hardik Pandya's shock trade back to Mumbai Indians to replace 5-time champion Rohit Sharma as captain sparked relentless booing and a massive fan rebellion.",
        image: "images/pandya.png",
        alt: "Hardik Pandya looking conflicted while walking onto a field as a massive crowd boos in the dark background",
        category: "scandal",
        story: "In one of the most polarizing moves in IPL history, Gujarat Titans' title-winning captain Hardik Pandya was traded back to his original franchise, Mumbai Indians, in an all-cash deal. The real shock came weeks later when MI unceremoniously sacked their beloved, five-time championship-winning captain Rohit Sharma to hand the reins to Pandya. The backlash was unprecedented. Pandya was loudly booed by his own home crowd at the Wankhede Stadium for weeks, and the fractured dressing room ultimately led to MI finishing dead last in the 2024 season."
    },
    {
        year: "2024",
        title: "Starc's 24.75 Crore Price Tag",
        desc: "Mitchell Starc became the most expensive player in IPL history when KKR bought him for ₹24.75 Crore, sparking massive debate over his value during a slow start to the season.",
        image: "images/starc.png",
        alt: "A glowing auction gavel smashing down next to a massive stack of money and Mitchell Starc",
        category: "scandal",
        story: "After an 8-year hiatus from the IPL, Australian fast bowler Mitchell Starc triggered an all-out bidding war between KKR and Gujarat Titans, ultimately selling to Kolkata for a mind-boggling ₹24.75 Crore ($2.98 million). The astronomical price tag became a massive controversy when Starc struggled immensely in the first half of the tournament, leaking runs and failing to take wickets. Critics and fans questioned the sanity of the auction system. However, Starc had the last laugh, delivering devastating, match-winning spells in Qualifier 1 and the Final to win the trophy for KKR, silencing his doubters exactly when it mattered most."
    },
    {
        year: "2014",
        title: "Pollard Throws Bat at Starc",
        desc: "In an explosive altercation, Kieron Pollard threw his bat at Mitchell Starc after the fast bowler backed out of his delivery stride and followed Pollard with the ball.",
        image: "images/pollard.png",
        alt: "Kieron Pollard angrily throwing his bat towards Mitchell Starc in an intense action shot",
        category: "pvp",
        story: "During an intense MI vs RCB match, Mitchell Starc bowled a bouncer to Kieron Pollard and made a passing comment. On the next delivery, Pollard backed away late, but Starc still fired the ball towards Pollard's legs. Enraged, Pollard forcefully flung his bat directly at Starc on the pitch. The bat slipped out of his hands, landing near mid-wicket. Both players were heavily fined, marking one of the ugliest physical altercations in IPL history."
    },
    {
        year: "2022",
        title: "Pant Rebellions Over No-Ball",
        desc: "Delhi Capitals captain Rishabh Pant angrily gestured for his batsmen to walk off the field during the final over after umpires refused to check a high full-toss for a waist-high no-ball.",
        image: "images/pant.png",
        alt: "Rishabh Pant standing on the boundary line, angrily waving his arms calling his batsmen back off the field",
        category: "umpire",
        story: "Delhi Capitals needed 36 runs off the final over against RR. Rovman Powell controversially smashed three consecutive sixes off Obed McCoy. The third delivery was a high full-toss that DC believed was a clear waist-high no-ball. When the umpires refused to refer it to the TV umpire, an infuriated Delhi captain Rishabh Pant signaled from the dugout for his batters to abandon the match and walk off the pitch. He even sent assistant coach Pravin Amre onto the field to argue with the umpires. Pant and Amre faced heavy fines and match bans for the unprecedented rebellion."
    },
    {
        year: "2012",
        title: "Shah Rukh Khan Banned from Wankhede",
        desc: "Bollywood megastar and KKR owner Shah Rukh Khan was banned from Mumbai's Wankhede Stadium for five years following a massive, heated altercation with security staff and MCA officials.",
        image: "images/srk.png",
        alt: "A silhouette of Shah Rukh Khan arguing furiously with security guards in a dark stadium",
        category: "scandal",
        story: "After a KKR victory over MI, team co-owner Shah Rukh Khan was allegedly stopped by security guards from entering the field with his children. This led to a massive, expletive-laden shouting match between the Bollywood superstar and Mumbai Cricket Association (MCA) officials late into the night. SRK claimed the guards physically pushed children, while the MCA claimed he was drunk and abusive. The fallout was severe: the MCA officially banned SRK from entering the iconic Wankhede Stadium for five years."
    },
    {
        year: "2016",
        title: "Teammates Clash: Rayudu vs Bhajji",
        desc: "Mumbai Indians teammates Ambati Rayudu and Harbhajan Singh nearly came to blows on the field over a misfield, shocking fans who rarely see teammates fight during a live match.",
        image: "images/rayudu.png",
        alt: "Two cricket players furiously arguing mid-pitch",
        category: "pvp",
        story: "Friendly fire is rare in cricket, but the tension of the IPL proved too much during an MI vs RPS match. After Ambati Rayudu failed to stop a boundary off Harbhajan Singh's bowling, Harbhajan screamed at him. Instead of taking it, Rayudu charged angrily towards his senior teammate. The two got completely in each other's faces mid-pitch before Harbhajan tried to calm Rayudu down. The explosive incident highlighted the massive pressure cooker environment of franchise cricket."
    },
    {
        year: "2023",
        title: "Kohli vs Naveen-ul-Haq: The Mango Feud",
        desc: "A heated on-field exchange between Virat Kohli and Afghan pacer Naveen-ul-Haq spilled over onto social media, resulting in a bizarre, months-long feud involving cryptic Instagram stories about mangoes.",
        image: "images/naveen.png",
        alt: "Two cricket players pointing aggressively at each other on the field",
        category: "pvp",
        story: "It started as a typical aggressive exchange between RCB's Virat Kohli and LSG's Naveen-ul-Haq during the late stages of a match. However, the tension refused to die down during the handshakes, leading to the infamous Kohli-Gambhir clash. But Naveen-ul-Haq kept the feud alive online, posting cryptic Instagram stories eating mangoes whenever Kohli or RCB failed in subsequent matches. The petty social media war captivated fans for the rest of the season."
    },
    {
        year: "2015",
        title: "Pollard Tapes His Mouth Shut",
        desc: "After being warned by the umpires for excessive sledging against Chris Gayle, Kieron Pollard bizarrely returned to the field with a large piece of actual tape covering his mouth.",
        image: "images/pollard-tape.png",
        alt: "A large cricket player sitting in the dugout with a piece of tape over his mouth",
        category: "umpire",
        story: "During an RCB vs MI match, Kieron Pollard was constantly chirping at his national teammate Chris Gayle. The umpires eventually stepped in and formally warned Pollard to remain quiet. In a hilarious and defiant act of malicious compliance, Pollard walked over to the dugout, grabbed a roll of strapping tape, and physically taped his own mouth shut. He spent the next few overs fielding on the boundary with a tape-gag, turning a tense umpiring warning into viral comedy."
    },
    {
        year: "2024",
        title: "Kohli's Rage Over High Full-Toss",
        desc: "Virat Kohli slammed his bat and knocked over a trash can in pure rage after being given out caught-and-bowled on a controversial high full-toss delivery by Harшит Rana.",
        image: "images/kohli-dissent.png",
        alt: "A cricket player violently knocking over the stumps with his bat in a fit of rage",
        category: "umpire",
        story: "During a crucial chase against KKR, Virat Kohli was caught off a high full toss from Harshit Rana. Kohli immediately reviewed it, claiming it was a waist-high no-ball. However, the Hawk-Eye ball-tracking technology calculated that because Kohli was standing outside his crease, the ball would have dipped below his waist line had he been in his normal stance. The Third Umpire gave him out. An incandescent Kohli screamed at the on-field umpire, violently smashed his bat against the boundary rope, and knocked over a trash can on his way to the dressing room, leading to a massive fine for dissent."
    },
    {
        year: "2010",
        title: "The Ban of Ravindra Jadeja",
        desc: "Rising star Ravindra Jadeja was banned for an entire IPL season after he was caught secretly trying to negotiate a better contract with other franchises outside the legal trading window.",
        image: "images/jadeja.png",
        alt: "A cricket player looking dejected while sitting alone on a bench in the shadows",
        category: "scandal",
        story: "Before he became a legendary all-rounder for CSK, a young Ravindra Jadeja was the breakout star for the Rajasthan Royals. However, ahead of the 2010 season, his contract expired. Instead of renewing with RR, Jadeja was caught secretly negotiating with the Mumbai Indians to try and secure a more lucrative deal, completely bypassing the IPL's strict Player Guidelines. The IPL Governing Council cracked down hard on this sheer insubordination, imposing an absolute one-year ban on Jadeja, forcing him to miss the entire 2010 season."
    },
    {
        year: "2013",
        title: "Pune Warriors India Quits",
        desc: "The Sahara-owned Pune Warriors India dramatically pulled out of the IPL entirely after a massive financial dispute over franchise fees with the BCCI, leaving the league scrambling.",
        image: "images/pwi.png",
        alt: "An empty cricket stadium with a single discarded blue and turquoise team flag on the grass",
        category: "scandal",
        story: "The Pune Warriors India, owned by the massive Sahara Group, were purchased for an astronomical $370 million in 2010. However, the team struggled miserably on the field for three years. Off the field, things were worse. Sahara demanded a reduction in their franchise fees, arguing the BCCI had not fulfilled a promise of a 94-match tournament. The BCCI refused and encashed Sahara's bank guarantee. In response, Sahara dramatically walked away from the IPL entirely just days after the 2013 season ended, dissolving the franchise forever."
    },
    {
        year: "2011",
        title: "The Snubbing of Sourav Ganguly",
        desc: "A massive auction shockwave: The iconic 'Prince of Kolkata' and former KKR captain Sourav Ganguly surprisingly went completely unsold at the mega-auction, triggering protests in Bengal.",
        image: "images/ganguly.png", 
        alt: "Iconic cricket captain walking away as an angry crowd riots",
        category: "scandal",
        story: "Sourav Ganguly was the face, the captain, and the undisputed king of the Kolkata Knight Riders for the first three seasons. However, ahead of the 2011 Mega Auction, KKR's management shockingly decided to release him and rebuild the team under Gautam Gambhir. Even more shocking: when Ganguly's name came up in the auction, not a single franchise bid for him. The news that the legendary Indian captain was 'unsold' caused a massive uproar. Fans in Kolkata rioted, burned effigies of the KKR management, and protested in the streets, unable to comprehend the brutal, unsentimental nature of franchise auction dynamics. He eventually joined Pune as an injury replacement later in the year."
    }
];

// Function to format data into HTML cards
function renderCards(filterCategory = 'all') {
    const container = document.getElementById('cards-container');
    if (!container) return;
    
    // Filter data
    const filteredData = filterCategory === 'all' ? controversiesData : controversiesData.filter(c => c.category === filterCategory);
    
    container.innerHTML = filteredData.map((c, originalIndex) => {
        // Find the absolute original index in the main array so the modal opens the correct story regardless of filter
        const actualIndex = controversiesData.findIndex(item => item.title === c.title);
        
        return `
            <article class="card" onclick="openModal(${actualIndex})" aria-label="${c.title}">
                <div class="card-img-placeholder" style="background-image: url('${c.image}'); background-size: cover; background-position: center;" role="img" aria-label="${c.alt}"></div>
                <div class="card-content">
                    <time class="card-year" datetime="${c.year}">${c.year}</time>
                    <h3 class="card-title">${c.title}</h3>
                    <p class="card-desc">${c.desc}</p>
                    <div class="card-footer">
                        <span class="read-more">Read More &rarr;</span>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

// Filter Logic Setup
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');
            
            // Render specific category
            const category = btn.getAttribute('data-filter');
            renderCards(category);
        });
    });
}

// Add scroll listener for nav bar styling
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(5, 5, 5, 0.9)';
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        nav.style.background = 'rgba(10, 10, 10, 0.7)';
        nav.style.boxShadow = 'none';
    }
});

// Modal Logic
const modal = document.getElementById('controversy-modal');
const closeBtn = document.querySelector('.close-modal');

function openModal(index) {
    const data = controversiesData[index];
    
    document.getElementById('modal-year').innerText = data.year;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-image').style.backgroundImage = `url('${data.image}')`;
    document.getElementById('modal-desc').innerText = data.desc;
    document.getElementById('modal-story').innerHTML = `<p>${data.story}</p>`;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Glitch text effect logic
const glitchText = document.querySelector('.glitch');
if (glitchText) {
    setInterval(() => {
        glitchText.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
        setTimeout(() => {
            glitchText.style.transform = 'translate(0, 0)';
        }, 50);
    }, 2000);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    renderCards();
    setupFilters();
});
