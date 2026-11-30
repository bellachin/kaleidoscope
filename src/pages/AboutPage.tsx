import AboutHero from '@/components/about/AboutHero';
import WhatIsKaleidoscope from '@/components/about/WhatIsKaleidoscope';
import OurMission from '@/components/about/OurMission';
import MeetOurTeam from '@/components/about/MeetOurTeam';
import TeamDescriptions from '@/components/about/TeamDescriptions';
import AvailablePositions from '@/components/about/AvailablePositions';
import remaRaghu from '@/assets/team/rema-raghu.png';
import trentWiles from '@/assets/team/trent-wiles.png';
import annaHall from '@/assets/team/anna-hall.png';
import bellaChin from '@/assets/team/bella-chin.png';
import ellaZou from '@/assets/team/ella-zou.jpg';
import krishPatel from '@/assets/team/krish-patel.png';
import sebastianRomero from '@/assets/team/sebastian-romero.png';
import salenaKha from '@/assets/team/salena-kha.jpg';

// Placeholder content. Replace with Sanity query results.
const hero = {
  heading: 'About Us',
  subtitle: 'Meet the people behind Kaleidoscope.',
};

// The Join Us button stays hidden (confirmed by Anna) until it has a real destination.
// To restore it, add `ctaLabel: 'Join Us'` and `ctaHref` here.
const about = {
  heading: 'What is Kaleidoscope?',
  body: 'Kaleidoscope is a student-led initiative supported by the Khoury dean’s office, dedicated to strengthening collaboration and communication between Khoury undergraduate student clubs and the broader university community. Founded in 2023, Kaleidoscope aims to empower clubs by offering access to Khoury resources, including funding, promotional support, and equitable institutional backing.',
};

const mission = {
  heading: 'Our Mission',
  body: 'Our mission is to cultivate a vibrant, connected community of students, faculty and staff, and organizations through shared opportunities and meaningful engagement.',
};

// Roster and order from Anna's updated list; headshots from the team deck (slides 7–9).
// Photos use empty alt text because the name is shown right below each one.
// `crop` regions center each face (positions measured with face detection on the original
// files); photos without one were already centered. Rema's crop is kept wide because her
// original is only 400px.
const team = {
  heading: 'Meet Our Team',
  members: [
    {
      id: 'co-president-rema-raghu',
      name: 'Rema Raghu',
      role: 'Co-President',
      photo: { src: remaRaghu, alt: '', crop: { x: 4.4, y: 0, width: 87 } },
    },
    {
      id: 'co-president-trent-wiles',
      name: 'Trent Wiles',
      role: 'Co-President',
      photo: { src: trentWiles, alt: '' },
    },
    {
      id: 'employer-connections-anna-hall',
      name: 'Anna Hall',
      role: 'Employer Connections Co-Lead',
      photo: { src: annaHall, alt: '' },
    },
    {
      id: 'employer-connections-bella-chin',
      name: 'Bella Chin',
      role: 'Employer Connections Co-Lead',
      photo: { src: bellaChin, alt: '' },
    },
    {
      id: 'events-ella-zou',
      name: 'Ella Zou',
      role: 'Events Lead',
      photo: { src: ellaZou, alt: '', crop: { x: 0, y: 2, width: 100 } },
    },
    {
      id: 'operations-krish-patel',
      name: 'Krish Patel',
      role: 'Operations Lead',
      photo: { src: krishPatel, alt: '', crop: { x: 15.2, y: 2, width: 84.7 } },
    },
    {
      id: 'marketing-sebastian-romero',
      name: 'Sebastian Romero',
      role: 'Marketing Lead',
      photo: { src: sebastianRomero, alt: '', crop: { x: 37.3, y: 35.7, width: 62.5 } },
    },
    {
      id: 'global-salena-kha',
      name: 'Salena Kha',
      role: 'Global Lead',
      photo: { src: salenaKha, alt: '', crop: { x: 11.5, y: 5.9, width: 88.5 } },
    },
  ],
} as const;

// Team descriptions: light edits of the original Notion wording ("Club Management" in Notion is
// shown as "Operations", matching the Operations Lead role).
const teams = {
  heading: 'Team Descriptions',
  teams: [
    {
      id: 'operations',
      name: 'Operations',
      description:
        'The Operations team manages Kaleidoscope’s finances and event funding requests for Khoury-affiliated clubs. We keep club records up to date, organize club fairs and Club Council meetings, and encourage collaboration across the Khoury community while supporting clubs’ independence.',
    },
    {
      id: 'community-events',
      name: 'Community Events',
      description:
        'The Community Events team builds community within the Khoury College of Computer Sciences. We organize events that bring Khoury student organizations and students together, creating opportunities to connect and collaborate.',
    },
    {
      id: 'employer-connections',
      name: 'Employer Connections',
      description:
        'The Employer Connections team connects Khoury student leaders with employers who can offer mentorship and support, helping their clubs grow and reach their full potential.',
    },
    {
      id: 'marketing',
      name: 'Marketing',
      description:
        'The Marketing team shares information, events and resources with Khoury faculty, club leaders and Kaleidoscope members. We help increase visibility for Kaleidoscope and keep the Khoury student community informed and connected.',
    },
    {
      id: 'global-experience',
      name: 'Global Experience',
      description:
        'The Global Experience team strengthens connections between CS communities across Northeastern’s global campuses. We encourage collaboration and help ensure every campus has the tools and support to thrive.',
    },
    {
      id: 'administration',
      name: 'Administration',
      description:
        'The Administration team is led by Kaleidoscope’s co-presidents and manages recruitment, executive reports and finances.',
    },
  ],
} as const;

const positions = {
  heading: 'Available Positions',
  message: 'There are no open positions at this time. Please check back for future opportunities!',
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <AboutHero {...hero} />

      <WhatIsKaleidoscope {...about} />
      <OurMission {...mission} />

      <MeetOurTeam {...team} />
      <TeamDescriptions {...teams} />
      <AvailablePositions {...positions} />
    </main>
  );
}
