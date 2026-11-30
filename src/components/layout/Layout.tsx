import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { CALENDAR_HREF } from '@/lib/links';
import ScrollToHash from './ScrollToHash';

const primaryNavItems = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Calendar', href: CALENDAR_HREF },
  { label: 'Resources', href: '/resources' },
];

export default function Layout() {
  return (
    <>
      <ScrollToHash />
      <Header navItems={primaryNavItems} />
      <Outlet />
      <Footer />
    </>
  );
}
