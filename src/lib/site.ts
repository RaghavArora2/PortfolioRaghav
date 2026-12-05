// Central source for links and contact data.

export const RESUME_URL = '/raghav-arora-resume.pdf';

export const CONTACT = {
  email: 'raghavarora419@gmail.com',
  phone: '+91 9815919243',
  phoneHref: 'tel:+919815919243',
  linkedin: 'https://www.linkedin.com/in/raghav-arora2003/',
  linkedinLabel: 'linkedin.com/in/raghav-arora2003',
  github: 'https://github.com/RaghavArora2',
  githubLabel: 'github.com/RaghavArora2',
  location: 'Noida, India',
};

export const NAV_LINKS = [
  { id: 'coach-ai', label: 'Coach AI' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'Builds' },
  { id: 'fit', label: 'Fit check' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ROLES_OPEN_TO = 'Product Manager · Associate Product Manager · AI Product roles';

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
};
