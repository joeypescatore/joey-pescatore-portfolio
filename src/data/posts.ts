export type PostSection = {
  id: string
  heading?: string
  paragraphs: string[]
}

export type Footnote = {
  text: string
  href: string
}

export type Scan = {
  name: string
  /** Percent judged human, 0–100. */
  human: number
  logo: string
}

export type Verification = {
  scans: Scan[]
  note: string
}

export type Post = {
  slug: string
  title: string
  date: string
  /** Path to a narration mp3 in /public. */
  audio?: string
  /** Shows a gray verified badge by the title; hover or tap opens these scores and the note. */
  verification?: Verification
  sections: PostSection[]
  footnotes?: Footnote[]
}

// Paragraph markup: [1] footnote ref, *italic*, a leading "> " makes a pull quote,
// and consecutive "- " lines become a bulleted list.
export const posts: Post[] = [
  {
    slug: 'proximity-thinking',
    title: 'Proximity Thinking (The things we let in our heads)',
    date: 'Dec 17, 2026',
    audio: '/audio/proximity-thinking.mp3',
    verification: {
      scans: [
        { name: 'GPTZero', human: 100, logo: '/detectors/gptzero.png' },
        { name: 'Pangram', human: 96, logo: '/detectors/pangram.png' },
      ],
      note: 'While my professional work embraces the use of AI, I make a point of writing these articles myself.',
    },
    sections: [
      {
        id: 'nothing-new',
        heading: 'There Is Nothing New In Human Experience',
        paragraphs: [
          'Every generation that has been or ever will be is poisoned with an innate selfishness in its way of thinking, believing that its experiences, anguish, rebellion, and desires are unique to its time, but scarcely is it ever true. One of my favorite lines in film is Paul Hunham’s monologue in *The Holdovers (2023)* where he states,',
          '> “...history is not simply the study of the past. It is an explanation of the present.” — Paul Hunham, The Holdovers',
          'This paradigm is no stranger to the world of extremist content. You may have heard of things like The Information Diet, popularized by technologist Clay Johnson where he made the case that just as the industrialization of food has created an epidemic of obesity by making cheap, addictive *calories* available at scale, the industrialization of information has created an epidemic of misinformation by making cheap, addictive *content* available at scale.[1] But humans have always built their understanding of the world from headlines. Before social media it was the news, before the news it was newspapers, and before newspapers it was word-of-mouth. This leads to mass emotion-driven misconceptions, largely because the world is far too complicated for you to form opinions on topics that are spoon fed to you fifteen seconds at a time. In 1976, communications researcher George Gerbner found that heavy television viewers tended to overestimate the prevalence of violence in society. This became known as mean world syndrome.[2] Sound familiar?',
          'It is true, we have unprecedented access to any information we could ever want but the access to said information and understanding it are two very different things.',
        ],
      },
      {
        id: 'economics-of-emotion',
        heading: 'The Economics of Emotion',
        paragraphs: [
          'Creating content that generates attention has become an extremely sought-after skill. Duolingo, the language learning app known for its social presence went viral late last year after their job posting for their ‘Director of Social Media’ role was offering upwards of $342,000.[3] Beating out (and in some cases, doubling) the average annual salary of a surgeon, corporate lawyer, nuclear engineer, and more. Showing there is a clear financially incentivized need to be able to draw emotion out of social media users. Now do I think every piece of content has malicious intent and is trying to manipulate an animalistic response out of you? Definitely not, but algorithms naturally reward this content because it is getting the most engagement, and if you’re unaware of how important engagement is to what shows up in your feed, I advise you to take a look at the point system X (formerly Twitter) uses to rank how well a piece of content performed which went public after they open-sourced their code.[4]',
          'And because this is how the algorithm operates ordinary experiences struggle to compete with emotionally provocative content.',
        ],
      },
      {
        id: 'proximity-thinking',
        heading: 'Proximity Thinking',
        paragraphs: [
          'What I mean by proximity thinking is our bias to mistake the world we experience both physically and digitally, for the world as it exists. For example, a college student can develop assumptions about men or women based on the behavior of what they experience on campus and assign it to an entire gender. Or someone surrounded by dysfunctional family homes might think that healthy relationships are in fact unnatural. The issue isn’t necessarily that their observations are incorrect, it’s that their observations aren’t representative of the larger cohort.',
          'Psychologists Amos Tversky and Daniel Kahneman described a closely related phenomenon in 1973 called the availability heuristic: our tendency to judge how common something is based on how easily examples come to mind.[5] But what is most visible to us is not necessarily what is the most common.',
          'Again, this phenomenon predates the internet.',
          'In a 1992 experiment, researchers had four women attend a college class at different times and didn’t allow any interaction with the other students. The students generally rated the girls they had seen more frequently as more attractive and someone they are more likely to get along with, despite having never interacted with them.[6] Familiarity alone was enough to influence their entire thought process.',
          'This is exactly how social media exploits your perception of the world but instead of being repeatedly exposed to a group of women, we’re being exposed to an ideology or outlook on the world.',
        ],
      },
      {
        id: 'algorithm-snowball',
        heading: 'The Algorithm Is A Snowball',
        paragraphs: [
          'Social media creates an artificial sense of proximity. Algorithms interpret your engagement as a sign of interest even if it stems from disagreement or a negative connotation. Exposure generates engagement, engagement generates further exposure, and repeated exposure can gradually spiral you into a form of manipulated influence. This is why if you interact with a piece of content and the algorithm knows you’re susceptible to engaging, they actively will feed you something it knows you’re on the complete opposite spectrum on. A truly viral video will often be exposed to both sides of the spectrum. Opposing views invite discourse and discourse equates to engagement.',
          'A fantastic example of the manipulated influence was the emergence of the manosphere, more specifically, Andrew Tate. In 2024, UCL found that misogynistic content on TikTok increased from 13% to 56% in just five days, with some engaging accounts initially exploring loneliness and self-improvement topics.[7] We see a similar mechanism in relationships where there is a constant perception devil on your shoulder in the form of “If your partner isn’t doing X, they don’t really love you”. And once you’re caught inside this loop it’s hard to see visibility outside of it.',
        ],
      },
      {
        id: 'subconscious',
        heading: 'How Your Subconscious Reacts',
        paragraphs: [
          'The danger in all of this isn’t that you’re just believing something outright, it’s more that you’re gradually developing an association between a group of people and a specific characteristic, possibly without ever deciding that it’s true.',
          'The average screen time in the US is 6 hours and 40 minutes.[8] Factoring in sleep, we are nearly spending just as much if not more time in the digital world, with constant exposure to the perception of these instances, than we are in the real world experiencing these instances.',
        ],
      },
      {
        id: 'neurological-filter',
        heading: 'How You Should React (The Neurological Filter)',
        paragraphs: [
          'So what are you supposed to do? Much of the conversation surrounding media literacy focuses on controlling how much consumption you’re ingesting; unfollow certain accounts, set screen time limits, delete socials altogether. These are okay first steps but they don’t eliminate your exposure to manipulative information as it only takes a few scrolls to be thrown back into the deep end and those precautions only speak to the content that exists digitally.',
          'The filter needs to exist one level deeper, not before the exposure, but between the exposure and the internalization. Imagine it as almost a bouncer to your mind, figuring out what deserves to become part of your understanding of reality and what doesn’t. It is not something you should have to do consciously, the goal is to make critical evaluation a habit rather than an exercise you have to remember every time you encounter any kind of information.',
          'In the beginning you might not be so lucky and so making it an exercise might be necessary for it to in turn become habitual. You can try and hone your instincts by just trying to ask more questions instead of taking things at face value, trust numbers, science, data.',
          '- What context could be missing?',
          '- Do I think this is really common or is it “engagement-bait”?',
          '- Would I be just as skeptical if this went against my current beliefs?',
          '- Is there any evidence or data that shows this exists beyond my immediate proximity?',
          'Slop, misinformation, and content that is going to take advantage of and exploit your insecurities are inevitable. It is much stronger to exist within the information storm without allowing it to plague your worldview, than it is to try and ignore it completely.',
          'If you do not take the act of building your view and understanding of the world into your own hands, you run the risk of having someone else build it for you.',
        ],
      },
    ],
    footnotes: [
      {
        text: 'Clay Johnson, The Information Diet: A Case for Conscious Consumption (O’Reilly Media, 2012).',
        href: 'https://www.oreilly.com/library/view/the-information-diet/9781449321536/',
      },
      {
        text: 'George Gerbner and Larry Gross, “Living with Television: The Violence Profile,” Journal of Communication 26(2), 1976, pp. 172–199.',
        href: 'https://doi.org/10.1111/j.1460-2466.1976.tb01397.x',
      },
      {
        text: 'Duolingo’s “Director of Social Media” posting, listed at $189,600–$342,000, as covered by The Drum (Aug 26, 2025).',
        href: 'https://www.thedrum.com/news/2025/08/26/duolingo-s-342000-social-media-salary-reflects-strategic-weight-social',
      },
      {
        text: 'TechCrunch, “X open-sources its ranking algorithm, letting users see if they’ve been shadowbanned” (Aug 13, 2026).',
        href: 'https://techcrunch.com/2026/08/13/x-open-sources-its-ranking-algorithm-letting-users-see-if-theyve-been-shadowbanned/',
      },
      {
        text: 'Amos Tversky and Daniel Kahneman, “Availability: A heuristic for judging frequency and probability,” Cognitive Psychology 5(2), 1973, pp. 207–232.',
        href: 'https://doi.org/10.1016/0010-0285(73)90033-9',
      },
      {
        text: 'Richard Moreland and Scott Beach, “Exposure effects in the classroom: The development of affinity among students,” Journal of Experimental Social Psychology 28(3), 1992, pp. 255–276.',
        href: 'https://doi.org/10.1016/0022-1031(92)90055-O',
      },
      {
        text: 'UCL and University of Kent, “Social media algorithms amplify misogynistic content to teens” (Feb 2024).',
        href: 'https://www.ucl.ac.uk/news/2024/feb/social-media-algorithms-amplify-misogynistic-content-teens',
      },
      {
        text: 'Average daily screen time in the US, 6 hours 40 minutes (DataReportal figures, as compiled by Backlinko).',
        href: 'https://backlinko.com/screen-time-statistics',
      },
    ],
  },
]
