export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "Next.js Conf 2026",
    image: "/images/event-full.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, CA",
    date: "June 18-19, 2026",
    time: "9:00 AM - 5:00 PM PDT",
  },
  {
    title: "React Summit",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "July 8-9, 2026",
    time: "10:00 AM - 6:00 PM CEST",
  },
  {
    title: "JS World Conference",
    image: "/images/event2.png",
    slug: "js-world-2026",
    location: "New York, NY",
    date: "August 12-14, 2026",
    time: "9:30 AM - 5:30 PM EDT",
  },
  {
    title: "AI & Web3 Hackathon",
    image: "/images/event3.png",
    slug: "ai-web3-hackathon-2026",
    location: "Austin, TX",
    date: "September 3-5, 2026",
    time: "All Day",
  },
  {
    title: "Cloud Native Meetup",
    image: "/images/event4.png",
    slug: "cloud-native-meetup-2026",
    location: "London, UK",
    date: "October 10, 2026",
    time: "6:00 PM - 9:00 PM BST",
  },
  {
    title: "DevOps Days",
    image: "/images/event5.png",
    slug: "devops-days-2026",
    location: "Toronto, Canada",
    date: "November 7-8, 2026",
    time: "9:00 AM - 4:30 PM EST",
  },
  {
    title: "Design Systems Meetup",
    image: "/images/event6.png",
    slug: "design-systems-meetup-2026",
    location: "Seattle, WA",
    date: "December 2, 2026",
    time: "5:30 PM - 8:30 PM PST",
  },
];
