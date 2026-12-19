// Project pictures from Adriel, cropped and converted to WebP
// (crops remove a browser tab bar and a personal to-do list).
import thaalamGlove from '../assets/projects/thaalam-glove.webp';
import thaalamDashboard from '../assets/projects/thaalam-dashboard.webp';
import calmOverview from '../assets/projects/calm-cockpit-overview.webp';
import calmAcademics from '../assets/projects/calm-cockpit-academics.webp';
import thanganTerminal from '../assets/projects/thangan-terminal.webp';
import thanganAsk from '../assets/projects/thangan-ask.webp';
import thanganDiscord from '../assets/projects/thangan-discord.webp';
import gasOverview from '../assets/projects/bharat-gas-overview.webp';
import gasAssign from '../assets/projects/bharat-gas-assign.webp';
import gasAssigned from '../assets/projects/bharat-gas-assigned.webp';
import gasRoles from '../assets/projects/bharat-gas-roles.webp';

// src, width, height (height keeps the space reserved, so nothing jumps as they load)
export const pics = {
  thaalamGlove: { src: thaalamGlove, w: 1600, h: 900, alt: 'The Thaalam glove: a white glove wired with LEDs, buzzers and a motion sensor, in front of a laptop running the dashboard.' },
  thaalamDashboard: { src: thaalamDashboard, w: 1280, h: 805, alt: 'The Thaalam dashboard: tempo controls on the left and a 3D chenda with coloured finger targets.' },
  calmOverview: { src: calmOverview, w: 1600, h: 822, alt: 'Calm Cockpit overview: today’s timetable, an attendance snapshot per subject and a grades snapshot.' },
  calmAcademics: { src: calmAcademics, w: 1600, h: 1000, alt: 'Calm Cockpit academics page: an SGPA trend chart and a semester table.' },
  thanganTerminal: { src: thanganTerminal, w: 1467, h: 820, alt: 'Thangan in the terminal: the Thangan banner and an attendance chart against an 80% line.' },
  thanganAsk: { src: thanganAsk, w: 1600, h: 519, alt: 'Thangan answering “which subject has my lowest attendance” and the follow-up “and the third lowest?”.' },
  gasOverview: { src: gasOverview, w: 1280, h: 800, alt: 'Bharat Gas Dashboard overview: shortcuts for each daily task, godown, shop and in-transit stock with reserved cylinders, a stock table per product code and today’s movement.' },
  gasAssign: { src: gasAssign, w: 1280, h: 800, alt: 'The Assign load form: pick a vehicle, the driver and where the cylinders come from, then enter how many full cylinders of each product.' },
  gasAssigned: { src: gasAssigned, w: 1280, h: 800, alt: 'The Assigned loads screen: one load waiting for its driver, with buttons to send the vehicle once accepted, reject, or cancel.' },
  gasRoles: { src: gasRoles, w: 1280, h: 800, alt: 'Set up, Roles tab: Administrator, Godown staff, Accounts and Delivery staff, each with a plain-language list of what it can do.' },
  thanganDiscord: { src: thanganDiscord, w: 1326, h: 712, alt: 'An attendance chart sent by the Thangan Discord bot.' },
};
