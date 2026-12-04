import type { Metadata } from 'next';
import ReelsDirectoryContent from '@/components/reels/ReelsDirectoryContent';

export const metadata: Metadata = {
  title: 'Logistics in Motion | Instagram Reels | KPS Worldwide Logistics',
  description:
    'Explore KPS Worldwide Logistics operations, shipments, freight forwarding, and logistics solutions through real moments.',
  alternates: {
    canonical: 'https://kpsgroups.net/reels',
  },
};

export default function ReelsPage() {
  return <ReelsDirectoryContent />;
}
