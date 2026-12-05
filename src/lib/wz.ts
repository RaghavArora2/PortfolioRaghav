// Product visuals hosted on wellnessz.in (Raghav's company site). Allowed in the CSP in netlify.toml.
const WZ = 'https://www.wellnessz.in/images/features/';
const FB = (name: string) =>
  `https://firebasestorage.googleapis.com/v0/b/wellnessz-cd603.appspot.com/o/WellnessZWebsiteImages%2F${name}.webp?alt=media`;

// Paths starting with / are real coach-panel screens self-hosted in public/screens.
export const wz = (file: string) => (file.startsWith('/') ? file : WZ + file);

export const BRAND_LOGOS = [
  { name: 'RebootGut', src: FB('reboot-gut') },
  { name: 'Nutri Health Bridge', src: FB('nutri-health-bridge') },
  { name: 'Wellness Circle', src: FB('wellness-circle') },
  { name: 'Fitly Diet', src: FB('fitly-diet') },
  { name: 'Ayufit', src: FB('ayufit') },
  { name: 'EZ Diet Plan', src: FB('ez-diet-plan') },
  { name: 'BUO', src: FB('buo') },
  { name: 'Nutri Coach', src: FB('nutri-coach') },
  { name: 'Aarambh', src: FB('aarambh') },
  { name: 'Perfect Body Life', src: FB('perfect-body-life') },
];

export const REBOOTGUT_LOGO = FB('reboot-gut');
export const WELLNESSZ_LOGO = 'https://www.wellnessz.in/images/WellnessZ.svg';
