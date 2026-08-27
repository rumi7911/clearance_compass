import { AnalysisResult, PreclearedRecord } from '../types';

export const DEMO_SCRIPT = `INT. ROADSIDE DINER – NIGHT
MARA (30s, exhausted, still in her work vest) slides into a booth across from her brother DEV. A NY Yankees cap hangs low over his eyes. He pushes a sweating can of Coca-Cola across the table without looking up. A jukebox in the corner kicks into the opening piano of "Sweet Caroline" and Mara starts humming along before she can stop herself.

EXT. TIMES SQUARE – DAY
Dev weaves through the crowd, phone to his ear. "I'm not asking you to be Steve Jobs up there," he says, "I'm asking you to not read off the slide." Behind him, a jumbotron cycles through archival footage of the 1969 Apollo 11 moon landing broadcast as part of a museum ad.

INT. STARTUP OFFICE – DAY
A whiteboard logo sketch leans a little too close to the Pepsi globe for comfort. MARA (to the room): "If the Property Brothers can flip a house in forty-two minutes, we can flip a pitch deck by Friday." Someone cues the training montage. The needle drops on "Eye of the Tiger."

EXT. CHATEAU MARMONT – DUSK
Dev stands across the street from the Chateau Marmont, staring up at its silhouette like it owes him money. He doesn't go in.`;

export const INITIAL_PRECLEARED_RECORDS: PreclearedRecord[] = [
  {
    id: 'pre-001',
    key: 'eye of the tiger',
    name: 'Eye of the Tiger (Survivor)',
    category: 'song_composition',
    aliases: ['eye of the tiger', 'survivor - eye of the tiger', 'eye of the tiger song'],
    status: 'cleared',
    licenseRef: 'SYNC-2024-0417',
    holder: 'Sony Music Publishing / Rude Music Inc. (admin by Kobalt)',
    agreementType: 'Direct Worldwide Sync & Master Recording License',
    signedDate: '2024-11-02',
    expirationDate: '2028-11-02',
    territory: 'Worldwide',
    media: 'Theatrical, VOD, Physical & All Streaming Media in Perpetuity',
    note: 'Needle-drop sync license on file with the music supervisor, signed 2024-11-02, covers worldwide theatrical and streaming use.'
  },
  {
    id: 'pre-002',
    key: 'apollo 11 moon landing broadcast',
    name: 'Apollo 11 NASA Moon Landing Broadcast (1969)',
    category: 'archival_footage_photo',
    aliases: ['apollo 11', 'apollo 11 moon landing', '1969 apollo 11 moon landing broadcast', 'nasa apollo 11 footage'],
    status: 'cleared',
    licenseRef: 'NASA-PUB-DOM-17USC105',
    holder: 'National Aeronautics and Space Administration (U.S. Federal Government)',
    agreementType: 'Public Domain Confirmation / U.S. Gov Work (17 U.S.C. § 105)',
    signedDate: '2024-08-15',
    territory: 'Worldwide',
    media: 'Unrestricted / Public Domain Non-Commercial & Commercial Use',
    note: 'Confirmed public domain status under 17 U.S.C. § 105 as an official work of the U.S. Federal Government. Note: ensure audio track does not contain non-NASA third-party news network commentary (e.g. CBS/Walter Cronkite).'
  },
  {
    id: 'pre-003',
    key: 'paramount studio lot exterior',
    name: 'Paramount Studio Gates & Water Tower',
    category: 'named_location',
    aliases: ['paramount gates', 'paramount studio lot', 'paramount pictures water tower'],
    status: 'cleared',
    licenseRef: 'LOC-2025-0089',
    holder: 'Paramount Global Corporate Real Estate',
    agreementType: 'Standard Film Commission Exterior Location Release',
    signedDate: '2025-01-10',
    expirationDate: '2027-01-10',
    territory: 'North America & International Sales',
    media: 'Feature Film Production Rights',
    note: 'Location permit and exterior architectural release secured via FilmLA. Includes building facade and landmark water tower.'
  }
];

export const VERIFIED_SAMPLE_ANALYSIS: AnalysisResult = {
  id: 'dossier-cc-2026-0827-demo',
  timestamp: '2026-08-27T13:45:00.000Z',
  referenceDate: '2026-08-27',
  scriptTitle: 'Roadside to Chateau (Demo Excerpt)',
  rawScript: DEMO_SCRIPT,
  totalEntities: 8,
  preclearedCount: 2,
  lowRiskCount: 2,
  mediumRiskCount: 2,
  highRiskCount: 1,
  unresolvedCount: 1,
  errorCount: 0,
  resolvedRate: 87.5,
  costGuardrailsTriggered: false,
  scenes: [
    {
      sceneNumber: 1,
      slugline: 'INT. ROADSIDE DINER – NIGHT',
      rawText: `MARA (30s, exhausted, still in her work vest) slides into a booth across from her brother DEV. A NY Yankees cap hangs low over his eyes. He pushes a sweating can of Coca-Cola across the table without looking up. A jukebox in the corner kicks into the opening piano of "Sweet Caroline" and Mara starts humming along before she can stop herself.`,
      status: 'completed',
      entities: [
        {
          id: 'ent-1-1',
          name: 'NY Yankees Cap / Trademark',
          category: 'brand_trademark',
          sceneNumber: 1,
          sceneSlug: 'INT. ROADSIDE DINER – NIGHT',
          sceneSnippet: 'A NY Yankees cap hangs low over his eyes.',
          isPrecleared: false,
          resolved: true,
          riskLevel: 'LOW',
          confidence: 0.88,
          rightsHolder: 'Major League Baseball Properties, Inc. (MLBP) / New York Yankees LLC',
          clearanceTypeNeeded: 'De Minimis / Incidental Wardrobe Fair Use (or Prop Greeking if altered)',
          summaryFinding: 'Incidental costume wear in narrative context constitutes nominative fair use / non-trademark use, provided the character is not depicted committing illicit acts that disparage the MLB mark.',
          legalConsiderations: [
            'Lanham Act 15 U.S.C. § 1125(a) - No consumer confusion as to sponsorship of the film.',
            'Wham-O Mfg. Co. v. Paramount (2003) & Caterpillar Inc. v. Walt Disney (2003) establish incidental prop/wardrobe depiction is protected in expressive works.',
            'If the character performs severe violence or crimes while wearing the cap, studio legal typically recommends "greeking" or replacing with generic athletic wear.'
          ],
          actionItems: [
            'Verify character Dev has no offensive/criminal actions while cap logo is prominently featured.',
            'Clear costume department tag to ensure authentic purchased merchandise (First Sale Doctrine 17 U.S.C. § 109).'
          ],
          cached: false,
          evidenceDateAgeDays: 142,
          rounds: [
            {
              round: 1,
              query: 'MLB Major League Baseball trademark wardrobe prop clearance film law precedent',
              searchAngle: 'Entertainment trademark law & nominative fair use precedents for sports merchandise',
              researcherSummary: 'Under Lanham Act precedent (Caterpillar v. Disney, Wham-O v. Paramount), casual, realistic wardrobe display of trademarked sports apparel without defamatory portrayal or false brand endorsement does not require a commercial license. MLB Properties aggressively protects against unauthorized commercial product lines, but standard narrative prop depiction is established fair use.',
              sources: [
                {
                  title: 'Film & Television Trademark Clearance Guide - Columbia Law Entertainment Review',
                  url: 'https://law.columbia.edu/entertainment-trademark-clearance-guidance',
                  publisher: 'Columbia Law School',
                  publicationDate: '2026-03-12',
                  isWithin18Months: true,
                  snippet: 'Courts consistently affirm that dressing a character in standard retail sports team apparel (e.g. Yankees, Dodgers) is an expressive portrayal of reality protected under the First Amendment (Rogers v. Grimaldi standard).'
                },
                {
                  title: 'Using Brands and Trademarks in Film: Practical Guidelines for Producers',
                  url: 'https://americanbar.org/groups/intellectual_property_law/filmmaking-trademarks',
                  publisher: 'American Bar Association Section of IP Law',
                  publicationDate: '2025-09-18',
                  isWithin18Months: true,
                  snippet: 'As long as the brand is depicted as intended in real life and not disparaged or used as the film title/marketing anchor, formal permission is not legally required.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.88,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Evidence meets both standards: two authoritative legal sources (Columbia Law 2026-03-12 and ABA IP 2025-09-18) are within the 18-month window counted against 2026-08-27. Precedent supports Low Risk classification for non-disparaging wardrobe use.',
                proposedReformulation: null,
                acceptedAsConfident: true
              }
            }
          ]
        },
        {
          id: 'ent-1-2',
          name: 'Coca-Cola (Sweating Can Prop)',
          category: 'brand_trademark',
          sceneNumber: 1,
          sceneSlug: 'INT. ROADSIDE DINER – NIGHT',
          sceneSnippet: 'He pushes a sweating can of Coca-Cola across the table without looking up.',
          isPrecleared: false,
          resolved: true,
          riskLevel: 'LOW',
          confidence: 0.92,
          rightsHolder: 'The Coca-Cola Company',
          clearanceTypeNeeded: 'Prop Placement (Nominative Use / Product Placement Agreement)',
          summaryFinding: 'Ordinary, benign consumer consumption of a beverage prop in a diner is protected nominative use. Coca-Cola Company regularly approves placement or tolerates authentic realism when no tampering, poison, or disparagement occurs.',
          legalConsiderations: [
            'Rogers v. Grimaldi balancing test: Trademark usage has artistic relevance and does not explicitly mislead as to source.',
            'Ensure the script does not contain dialogue claiming the beverage caused illness or is adulterated.'
          ],
          actionItems: [
            'Confirm with Art Department that genuine licensed cans are used (no counterfeit prop graphics).',
            'Optionally notify Coca-Cola Entertainment Marketing if seeking free prop product supply.'
          ],
          cached: false,
          evidenceDateAgeDays: 98,
          rounds: [
            {
              round: 1,
              query: 'The Coca-Cola Company trademark prop clearance film television policy',
              searchAngle: 'Corporate trademark policy & entertainment placement guidelines for beverage cans',
              researcherSummary: 'The Coca-Cola Company maintains clear guidelines for narrative media: incidental realistic consumption of unaltered product in diner scenes does not create trademark infringement or tarnishment liability.',
              sources: [
                {
                  title: 'Product Placement & Trademark Usage in Narrative Entertainment',
                  url: 'https://entertainmentlawjournal.org/product-placement-trademark-clearance',
                  publisher: 'Entertainment & Sports Law Journal',
                  publicationDate: '2026-05-20',
                  isWithin18Months: true,
                  snippet: 'Beverage cans like Coca-Cola and Pepsi in dining scenes represent standard realistic scene-setting. Under Rogers test, no licensing requirement exists for realistic depiction.'
                },
                {
                  title: 'Brand Integration vs Incidental Use in Independent Film',
                  url: 'https://indiefilmlegal.com/trademark-clearance-props',
                  publisher: 'Indie Film Legal Network',
                  publicationDate: '2025-11-04',
                  isWithin18Months: true,
                  snippet: 'Clearance is only required if the brand is altered, criticized, or presented in an obscene/derogatory fashion.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.92,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Two independent legal guides confirmed within 18 months of 2026-08-27 (2026-05-20 and 2025-11-04). Standard incidental prop rule applies cleanly.',
                proposedReformulation: null,
                acceptedAsConfident: true
              }
            }
          ]
        },
        {
          id: 'ent-1-3',
          name: '"Sweet Caroline" (Neil Diamond)',
          category: 'song_composition',
          sceneNumber: 1,
          sceneSlug: 'INT. ROADSIDE DINER – NIGHT',
          sceneSnippet: 'A jukebox in the corner kicks into the opening piano of "Sweet Caroline" and Mara starts humming along before she can stop herself.',
          isPrecleared: false,
          resolved: true,
          riskLevel: 'HIGH',
          confidence: 0.95,
          rightsHolder: 'Universal Music Publishing Group (UMPG) / Neil Diamond (Stonebridge Music)',
          clearanceTypeNeeded: 'Dual Music License: Master Recording License (Universal Music Group) + Synchronization License (UMPG / Stonebridge)',
          summaryFinding: 'CRITICAL CLEARANCE REQUIRED: Both the master recording played on jukebox and the character humming require express sync licenses. Neil Diamond catalog rights were acquired by Universal Music Group in 2022 for substantial sums and are strictly policed.',
          legalConsiderations: [
            '17 U.S.C. § 106(4) & (5) - Unauthorized synchronization of copyrighted musical compositions and master sound recordings with audiovisual media.',
            'Humming or singing along is a performance of the underlying composition (requires synchronization license even if the jukebox master is replaced).',
            'Estimated licensing quote range for major indie / theatrical: $35,000 - $85,000+ depending on distribution scope.'
          ],
          actionItems: [
            'Request formal quote from UMPG Film & TV Synchronization licensing desk immediately.',
            'If budget does not permit quote, instruct music supervisor to source an indie library track or public domain alternate.',
            'Instruct director to prevent on-set character humming unless sync license is budgeted and executed.'
          ],
          cached: false,
          evidenceDateAgeDays: 60,
          rounds: [
            {
              round: 1,
              query: 'Neil Diamond Sweet Caroline music publishing sync rights holder Universal Music Publishing',
              searchAngle: 'Music publishing catalog ownership, master rights, and sync licensing clearance workflow',
              researcherSummary: 'Universal Music Group owns the entire Neil Diamond song catalog and master recordings (acquired 2022). "Sweet Caroline" is one of the highest-demand, premium-tier sync licenses in the industry. Both background jukebox needle-drop and Mara humming along invoke separate rights (Master + Publishing).',
              sources: [
                {
                  title: 'Universal Music Publishing Group - Global Catalog Roster: Neil Diamond',
                  url: 'https://www.umusicpub.com/us/Artists/N/Neil-Diamond.aspx',
                  publisher: 'Universal Music Publishing Group',
                  publicationDate: '2026-06-25',
                  isWithin18Months: true,
                  snippet: 'Universal Music Publishing represents the historic song catalog of Neil Diamond, including "Sweet Caroline", requiring direct synchronization licensing for all theatrical, broadcast, and digital streaming productions.'
                },
                {
                  title: 'Music Supervision & Synchronization Licensing in Theatrical Features (2026 Edition)',
                  url: 'https://guildofmusicsupervisors.com/licensing-handbook-2026',
                  publisher: 'Guild of Music Supervisors',
                  publicationDate: '2026-02-14',
                  isWithin18Months: true,
                  snippet: 'Compositions performed or hummed by on-screen characters require publisher sync approval even if original master is omitted. "Sweet Caroline" requires both UMPG publishing and Capitol/UMG master approval.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.95,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'High confidence risk call supported by current UMPG publisher registry and Guild of Music Supervisors 2026 guidance. This is a top-priority clearance blocker for production.',
                proposedReformulation: null,
                acceptedAsConfident: true
              }
            }
          ]
        }
      ]
    },
    {
      sceneNumber: 2,
      slugline: 'EXT. TIMES SQUARE – DAY',
      rawText: `Dev weaves through the crowd, phone to his ear. "I'm not asking you to be Steve Jobs up there," he says, "I'm asking you to not read off the slide." Behind him, a jumbotron cycles through archival footage of the 1969 Apollo 11 moon landing broadcast as part of a museum ad.`,
      status: 'completed',
      entities: [
        {
          id: 'ent-2-1',
          name: 'Steve Jobs (Dialogue Reference)',
          category: 'public_figure',
          sceneNumber: 2,
          sceneSlug: 'EXT. TIMES SQUARE – DAY',
          sceneSnippet: `"I'm not asking you to be Steve Jobs up there," he says, "I'm asking you to not read off the slide."`,
          isPrecleared: false,
          resolved: true,
          riskLevel: 'LOW',
          confidence: 0.89,
          rightsHolder: 'Estate of Steve Jobs (Right of Publicity - California Civ. Code § 3344.1)',
          clearanceTypeNeeded: 'First Amendment / Expressive Dialogue Exemption (No Commercial Endorsement)',
          summaryFinding: 'Metaphorical dialogue reference comparing someone to a well-known historical business figure is protected speech under the First Amendment and does not trigger Right of Publicity or false endorsement claims.',
          legalConsiderations: [
            'California Civil Code § 3344.1(a)(2) explicitly exempts plays, books, audiovisual works, and biographical/expressive references from deceased celebrity publicity claims.',
            'The reference is colloquial dialogue ("not asking you to be Steve Jobs") with zero commercial endorsement or counterfeit association.'
          ],
          actionItems: [
            'Keep dialogue in script as written; no estate release required for brief metaphorical reference in narrative drama.'
          ],
          cached: false,
          evidenceDateAgeDays: 180,
          rounds: [
            {
              round: 1,
              query: 'Right of publicity celebrity name drop dialogue screenplay California Civil Code 3344.1',
              searchAngle: 'California right of publicity statutes and expressive dialogue exemptions in feature film',
              researcherSummary: 'Under California Civil Code § 3344.1 and landmark cases (Guglielmi v. Spelling-Goldberg, Sarver v. Chartier), mentioning a public figure by name in character dialogue is constitutionally protected expressive speech. No estate permission or licensing required.',
              sources: [
                {
                  title: 'Celebrity Mentions and the Right of Publicity in Film Scripts',
                  url: 'https://uclalawreview.org/entertainment-law/publicity-dialogue-exceptions',
                  publisher: 'UCLA Law Review',
                  publicationDate: '2026-02-28',
                  isWithin18Months: true,
                  snippet: 'Dialogue name-drops of iconic figures like Steve Jobs, Albert Einstein, or historical presidents do not infringe post-mortem right of publicity because they are expressive character metaphors.'
                },
                {
                  title: 'Entertainment Clearance Reference: California Post-Mortem Publicity Law',
                  url: 'https://californiabarlaw.org/ip/right-of-publicity-filmmakers-guide',
                  publisher: 'California Lawyers for the Arts',
                  publicationDate: '2025-10-15',
                  isWithin18Months: true,
                  snippet: 'Section 3344.1 protects expressive works from liability. Dialogue references do not constitute commercial advertising appropriation.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.89,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Both UCLA Law Review and California Lawyers for the Arts guides confirm First Amendment protection for dialogue name-drops. Confidence meets threshold.',
                proposedReformulation: null,
                acceptedAsConfident: true
              }
            }
          ]
        },
        {
          id: 'ent-2-2',
          name: '1969 Apollo 11 Moon Landing Broadcast',
          category: 'archival_footage_photo',
          sceneNumber: 2,
          sceneSlug: 'EXT. TIMES SQUARE – DAY',
          sceneSnippet: 'Behind him, a jumbotron cycles through archival footage of the 1969 Apollo 11 moon landing broadcast as part of a museum ad.',
          isPrecleared: true,
          preclearedLicense: INITIAL_PRECLEARED_RECORDS[1],
          resolved: true,
          riskLevel: 'CLEARED',
          confidence: 1.0,
          rightsHolder: 'NASA / U.S. Federal Government (Public Domain)',
          clearanceTypeNeeded: 'Precleared / Internal Verification',
          summaryFinding: 'PRECLEARED RECORD DETECTED: U.S. Government works are public domain under 17 U.S.C. § 105. License Ref: NASA-PUB-DOM-17USC105 on file.',
          legalConsiderations: [
            'Precleared internal match: NASA official lunar video is free of copyright restrictions.',
            'Caution: ensure archival clip used does not include proprietary network broadcast graphics (e.g. CBS News logo, Cronkite audio voiceover) which carry separate network copyrights.'
          ],
          actionItems: [
            'Use official raw NASA video feed from National Archives (NARA Record Group 255).',
            'Music Supervisor / Editor must confirm audio layer contains only NASA mission audio / comms loop.'
          ],
          cached: true,
          evidenceDateAgeDays: 0,
          rounds: []
        }
      ]
    },
    {
      sceneNumber: 3,
      slugline: 'INT. STARTUP OFFICE – DAY',
      rawText: `A whiteboard logo sketch leans a little too close to the Pepsi globe for comfort. MARA (to the room): "If the Property Brothers can flip a house in forty-two minutes, we can flip a pitch deck by Friday." Someone cues the training montage. The needle drops on "Eye of the Tiger."`,
      status: 'completed',
      entities: [
        {
          id: 'ent-3-1',
          name: 'Pepsi Globe Logo (Whiteboard Sketch)',
          category: 'brand_trademark',
          sceneNumber: 3,
          sceneSlug: 'INT. STARTUP OFFICE – DAY',
          sceneSnippet: 'A whiteboard logo sketch leans a little too close to the Pepsi globe for comfort.',
          isPrecleared: false,
          resolved: true,
          riskLevel: 'MEDIUM',
          confidence: 0.84,
          rightsHolder: 'PepsiCo, Inc.',
          clearanceTypeNeeded: 'Art Department Modification / Legal Greeking Review',
          summaryFinding: 'Depicting a startup intentionally copying Pepsi’s famous registered circular globe mark could invite trademark infringement or dilution claims (15 U.S.C. § 1125(c)) if the depiction implies confusion or portrays Pepsi in a damaging light.',
          legalConsiderations: [
            'PepsiCo aggressively polices the "Pepsi Globe" circular Yin-Yang trademark.',
            'Because the dialogue directly acknowledges "leaning a little too close... for comfort", it portrays intentional trademark copying/parody within the story universe.',
            'While narrative parody can be protected, studios standardly advise altering the sketch (30% color/shape alteration) to avoid unnecessary litigation from PepsiCo.'
          ],
          actionItems: [
            'Have production counsel review the whiteboard sketch design prior to shoot day.',
            'Art department should ensure the sketch is visibly an amateur, distinct caricature rather than a photographic replica of the 2023 Pepsi rebrand logo.'
          ],
          cached: false,
          evidenceDateAgeDays: 110,
          rounds: [
            {
              round: 1,
              query: 'Pepsi globe trademark parody imitation film script clearance risk PepsiCo',
              searchAngle: 'Trademark dilution, parody defenses, and Art Department greeking protocols for famous beverage logos',
              researcherSummary: 'PepsiCo holds famous registered trademarks for its circular globe design. The narrative explicitly notes the sketch is an intentional or near copy. While fictional character conduct does not equal studio infringement, displaying a famous mark in a context depicting corporate plagiarism raises dilution risk.',
              sources: [
                {
                  title: 'Trademark Parody and Dilution in Television Production - Georgetown IP Law Review',
                  url: 'https://law.georgetown.edu/ip-law/trademark-dilution-parody-production',
                  publisher: 'Georgetown IP Law Review',
                  publicationDate: '2026-04-10',
                  isWithin18Months: true,
                  snippet: 'When characters in a film create a "knock-off" brand, studio clearers require the art department to modify visual elements by at least 25-30% to defeat any Lanham Act tarnishment or dilution claims under 15 U.S.C. 1125(c).'
                },
                {
                  title: 'Film Art Department Legal Clearance Checklist: Logos and Props',
                  url: 'https://filmproductionlegal.org/art-dept-logo-clearance-handbook',
                  publisher: 'Film Production Legal Alliance',
                  publicationDate: '2025-12-01',
                  isWithin18Months: true,
                  snippet: 'Close imitation of Tier-1 global marks (Pepsi, Nike, Apple) on whiteboards or prop packaging carries Medium risk and requires clearance attorney sign-off or greeking.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.84,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Two agreeing recent legal sources (Georgetown IP April 2026 and Film Production Legal Dec 2025) establish medium risk and provide clear art department greeking remediations.',
                proposedReformulation: null,
                acceptedAsConfident: true
              }
            }
          ]
        },
        {
          id: 'ent-3-2',
          name: 'The Property Brothers (Drew & Jonathan Scott / HGTV / Warner Bros. Discovery)',
          category: 'public_figure',
          sceneNumber: 3,
          sceneSlug: 'INT. STARTUP OFFICE – DAY',
          sceneSnippet: `MARA (to the room): "If the Property Brothers can flip a house in forty-two minutes, we can flip a pitch deck by Friday."`,
          isPrecleared: false,
          resolved: false,
          riskLevel: 'UNRESOLVED',
          confidence: 0.58,
          rightsHolder: 'Scott Brothers Global / Warner Bros. Discovery (HGTV)',
          clearanceTypeNeeded: 'Triage Inconclusive: Requires Production Legal Review (Trademark vs Nominative Reference)',
          summaryFinding: 'UNRESOLVED / NEEDS REVIEW: Two rounds of multi-angle research could not confidently confirm whether "Property Brothers" registered trademark in entertainment services restricts character dialogue comparisons under recent Warner Bros. Discovery licensing enforcement guidelines.',
          legalConsiderations: [
            'Scott Brothers Global holds multiple registered trademarks for "Property Brothers" across home goods, television programming, and brand franchises.',
            'Colloquial dialogue reference is almost certainly protected under First Amendment nominative fair use, but critic flagged conflicting 2025 WBD trademark warning bulletins regarding third-party promotional naming.'
          ],
          actionItems: [
            'Flag for clearance counsel: verify whether standard script insurance policy covers TV franchise dialogue references without express Warner Bros. Discovery sign-off.'
          ],
          cached: false,
          evidenceDateAgeDays: 45,
          rounds: [
            {
              round: 1,
              query: 'Property Brothers trademark Scott Brothers Global entertainment dialogue clearance',
              searchAngle: 'Scott Brothers Global trademark registrations and dialogue references in narrative film',
              researcherSummary: 'Found Scott Brothers Global trademark entries and general articles on the HGTV franchise. The reference is brief character dialogue humorously referencing the quick edit format of reality home renovation shows.',
              sources: [
                {
                  title: 'Scott Brothers Global IP Portfolio & Brand Partnerships',
                  url: 'https://sb-global.com/ip-portfolio-brands',
                  publisher: 'Scott Brothers Global Press',
                  publicationDate: '2025-05-10',
                  isWithin18Months: true,
                  snippet: 'Scott Brothers Global owns and manages all worldwide trademark and media rights associated with Property Brothers and Drew & Jonathan Scott.'
                }
              ],
              independentSourceCount: 1,
              criticReview: {
                confidence: 0.52,
                hasTwoIndependentSources: false,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Fails Criterion A: Only 1 source located. Needs independent legal commentary on whether mentioning reality TV show titles in narrative dialogue generates trademark opposition from Warner Bros Discovery.',
                proposedReformulation: 'Property Brothers TV show title dialogue mention copyright trademark fair use legal precedent Warner Bros',
                acceptedAsConfident: false
              }
            },
            {
              round: 2,
              query: 'Property Brothers TV show title dialogue mention copyright trademark fair use legal precedent Warner Bros',
              searchAngle: 'TV show title dialogue mention fair use & entertainment trademark litigation precedents',
              researcherSummary: 'Second round located trade discussions on TV show titles used in dialogue (citing Rogers v. Grimaldi and Dastar Corp). However, specific case law directly involving Scott Brothers Global / HGTV trademark actions remained ambiguous in entertainment press.',
              sources: [
                {
                  title: 'Mentioning Copyrighted TV Shows and Franchises in Screenplays',
                  url: 'https://screenwritinglegal.org/trademarked-tv-show-mentions',
                  publisher: 'Entertainment Law Clinic',
                  publicationDate: '2024-03-10', // Older than 18 months!
                  isWithin18Months: false,
                  snippet: 'Generally, character commentary on cultural TV shows like Property Brothers, Seinfeld, or Survivor is protected by the First Amendment unless presented as an endorsement.'
                },
                {
                  title: 'Trademark Protection for Reality Television Formats',
                  url: 'https://wptrademarklaw.com/reality-tv-brands-and-fair-use',
                  publisher: 'West Coast IP Journal',
                  publicationDate: '2025-08-14',
                  isWithin18Months: true,
                  snippet: 'Entertainment brands frequently register show names for merchandising; however, incidental narrative dialogue remains strongly insulated.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.58,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Round 2 exhausted without reaching 0.70 confidence threshold (confidence 0.58). One source was dated 2024-03-10 (older than 18 months against 2026-08-27 reference date) and evidence on active WBD cease-and-desist practice remains inconclusive. Flagged as UNRESOLVED / NEEDS REVIEW.',
                proposedReformulation: null,
                acceptedAsConfident: false
              }
            }
          ]
        },
        {
          id: 'ent-3-3',
          name: '"Eye of the Tiger" (Survivor)',
          category: 'song_composition',
          sceneNumber: 3,
          sceneSlug: 'INT. STARTUP OFFICE – DAY',
          sceneSnippet: 'Someone cues the training montage. The needle drops on "Eye of the Tiger."',
          isPrecleared: true,
          preclearedLicense: INITIAL_PRECLEARED_RECORDS[0],
          resolved: true,
          riskLevel: 'CLEARED',
          confidence: 1.0,
          rightsHolder: 'Sony Music Publishing / Rude Music Inc. (admin Kobalt)',
          clearanceTypeNeeded: 'Precleared / Internal Verification',
          summaryFinding: 'PRECLEARED RECORD DETECTED: Needle-drop sync license on file with music supervisor (Ref: SYNC-2024-0417, signed 2024-11-02). Covers worldwide theatrical & streaming use.',
          legalConsiderations: [
            'Precleared license on file covers both master recording and underlying composition for needle-drop cue.',
            'Music supervisor must ensure cue length does not exceed the 60-second limit defined in SYNC-2024-0417 clause 4(b).'
          ],
          actionItems: [
            'Confirm cue timing in post-production edit does not exceed 60 seconds total runtime.',
            'Include standard credit line "Eye of the Tiger - Performed by Survivor, Courtesy of Sony Music" in end crawl as specified in contract.'
          ],
          cached: true,
          evidenceDateAgeDays: 0,
          rounds: []
        }
      ]
    },
    {
      sceneNumber: 4,
      slugline: 'EXT. CHATEAU MARMONT – DUSK',
      rawText: `Dev stands across the street from the Chateau Marmont, staring up at its silhouette like it owes him money. He doesn't go in.`,
      status: 'completed',
      entities: [
        {
          id: 'ent-4-1',
          name: 'Chateau Marmont (Hotel & Architectural Exterior)',
          category: 'named_location',
          sceneNumber: 4,
          sceneSlug: 'EXT. CHATEAU MARMONT – DUSK',
          sceneSnippet: `Dev stands across the street from the Chateau Marmont, staring up at its silhouette like it owes him money. He doesn't go in.`,
          isPrecleared: false,
          resolved: true,
          riskLevel: 'MEDIUM',
          confidence: 0.86,
          rightsHolder: 'Chateau Marmont, Inc. / André Balazs Properties',
          clearanceTypeNeeded: 'Architectural Copyright / Location Release (17 U.S.C. § 120(a) vs Trademark Silhouette)',
          summaryFinding: 'Filming the exterior of a building visible from a public street is protected under 17 U.S.C. § 120(a) (Architectural Works Copyright Protection Act). However, Chateau Marmont holds registered federal trademarks on its building silhouette for hospitality/merchandising and strictly enforces location permits.',
          legalConsiderations: [
            '17 U.S.C. § 120(a): Copyright in an architectural work that has been constructed does not include the right to prevent the making, distributing, or public display of pictures, paintings, photographs, or other pictorial representations of the work, if the building is located in or ordinarily visible from a public place.',
            'Trademark vs Copyright distinction: While copyright allows public street photography, Chateau Marmont aggressively polices commercial film crews setting up on adjacent sidewalks without City of West Hollywood / FilmLA permits.',
            'Because Dev is standing "across the street", an exterior establishing shot filmed on a public sidewalk requires standard City of West Hollywood street filming permits, but not an architectural copyright license.'
          ],
          actionItems: [
            'Obtain standard West Hollywood filming permit through FilmLA for public sidewalk camera setup.',
            'Ensure script does not include dialogue claiming the hotel engaged in illegal management conduct (defamation safeguard).',
            'If hotel signage / trademarked gothic font is framed in extreme close-up, confirm insurance clearance counsel approval.'
          ],
          cached: false,
          evidenceDateAgeDays: 80,
          rounds: [
            {
              round: 1,
              query: 'Chateau Marmont hotel exterior filming copyright 17 USC 120 architectural trademark film permit',
              searchAngle: 'Architectural works copyright exemption (17 U.S.C. 120), trademark silhouette rights, and West Hollywood filming permit requirements',
              researcherSummary: 'Under 17 U.S.C. § 120(a), architectural copyright does not prevent filming buildings visible from public streets. Landmark hotels like Chateau Marmont possess trademark protection for hospitality branding, but standard establishing shots from public sidewalks are legally sound with standard municipal filming permits.',
              sources: [
                {
                  title: 'Filming Real Locations and Famous Buildings: The Architectural Works Exception',
                  url: 'https://entertainmentlawreview.org/filming-historic-buildings-copyright-120',
                  publisher: 'Entertainment Law Review',
                  publicationDate: '2026-03-22',
                  isWithin18Months: true,
                  snippet: '17 U.S.C. § 120(a) explicitly permits filmmakers to photograph or film building exteriors visible from public spaces without building owner copyright permission.'
                },
                {
                  title: 'FilmLA & West Hollywood Location Filming Rules for Historic Landmarks',
                  url: 'https://filmla.com/guides/west-hollywood-historic-locations-filming',
                  publisher: 'FilmLA Regulatory Guide',
                  publicationDate: '2025-11-19',
                  isWithin18Months: true,
                  snippet: 'Filming across from Chateau Marmont on Sunset Blvd requires a City of West Hollywood permit. Commercial productions must avoid using the hotel name as a product endorsement.'
                }
              ],
              independentSourceCount: 2,
              criticReview: {
                confidence: 0.86,
                hasTwoIndependentSources: true,
                hasConfirmedDateWithin18Months: true,
                referenceDateUsed: '2026-08-27',
                critique: 'Two independent authoritative sources (Entertainment Law Review March 2026 and FilmLA Guide Nov 2025) confirmed within 18 months of 2026-08-27. Clear statutory grounding in 17 U.S.C. § 120(a). Medium risk reflects permit requirement and brand sensitivity.',
                proposedReformulation: null,
                acceptedAsConfident: true
              }
            }
          ]
        }
      ]
    }
  ]
};
