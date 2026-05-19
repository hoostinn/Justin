import Portfolio from './Portfolio';

export const metadata = {
  title: 'Justin Park | Software Engineer & Product Leader',
  description:
    'Interactive portfolio showcasing product thinking, technical leadership, and passion for building great experiences.',
  openGraph: {
    title: 'Justin Park | Software Engineer & Product Leader',
    description:
      'Interactive portfolio showcasing product thinking, technical leadership, and passion for building great experiences.',
    type: 'website',
    url: 'https://justinpark.dev',
    siteName: 'Justin Park',
  },
};

export default function Home() {
  return <Portfolio />;
}
