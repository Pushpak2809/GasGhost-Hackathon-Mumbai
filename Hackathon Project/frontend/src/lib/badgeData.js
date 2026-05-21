export const CHAIN_ID = 84532;
export const CHAIN_ID_HEX = '0x14A34';
export const BASE_SEPOLIA_RPC = 'https://sepolia.base.org';
export const BADGE_CONTRACT_ADDRESS = '0x795B008e326a46ef5eF3A45Daaaf57320AaBBFDd';

export const BADGE_TIERS = [
  {
    name: 'Achievement',
    contractTier: 'Tier1',
    contractValue: 0,
    symbol: '🏆',
    achievement: 'Achievement',
    description: 'Awarded for outstanding accomplishment and excellence.',
    accent: '#FFD700',
  },
  {
    name: 'Completion',
    contractTier: 'Tier2',
    contractValue: 1,
    symbol: '✅',
    achievement: 'Completion',
    description: 'Awarded for successfully completing a project or task.',
    accent: '#3B82F6',
  },
  {
    name: 'Membership',
    contractTier: 'Tier3',
    contractValue: 2,
    symbol: '👥',
    achievement: 'Membership',
    description: 'Awarded for joining and participating in the community.',
    accent: '#8B5CF6',
  },
  {
    name: 'Attendance',
    contractTier: 'Tier4',
    contractValue: 3,
    symbol: '✨',
    achievement: 'Attendance',
    description: 'Awarded for consistent attendance and engagement.',
    accent: '#14B8A6',
  },
  {
    name: 'Excellence',
    contractTier: 'Tier5',
    contractValue: 4,
    symbol: '⭐',
    achievement: 'Excellence',
    description: 'Awarded for exceptional performance and excellence.',
    accent: '#EF4444',
  },
  {
    name: 'Milestone',
    contractTier: 'Tier6',
    contractValue: 5,
    symbol: '🎯',
    achievement: 'Milestone',
    description: 'Awarded for reaching an important milestone.',
    accent: '#F97316',
  },
  {
    name: 'Contribution',
    contractTier: 'Tier7',
    contractValue: 6,
    symbol: '💚',
    achievement: 'Contribution',
    description: 'Awarded for meaningful contributions and impact.',
    accent: '#10B981',
  },
  {
    name: 'Recognition',
    contractTier: 'Tier8',
    contractValue: 7,
    symbol: '👑',
    achievement: 'Recognition',
    description: 'Awarded in recognition of outstanding service and dedication.',
    accent: '#1E3A5F',
  },
];

export function getBadgeTier(name) {
  return BADGE_TIERS.find((tier) => tier.name === name) ?? BADGE_TIERS[0];
}
