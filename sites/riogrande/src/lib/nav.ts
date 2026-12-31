import { site } from './site';

/** The header: the five places most people go. Donate and the phone sit beside them. */
export const HEADER: [string, string, string][] = [
  ['Projects', '/current-projects/', 'projects'],
  ['Landowners', '/landowners/', 'landowners'],
  ['Volunteer', '/volunteer/', 'volunteer'],
  ['River safety', '/rg-boater-safety/', 'safety'],
  ['About', '/about-us-1/', 'about'],
];

/** The whole site, in the footer. */
export const MAP: [string, [string, string][]][] = [
  ['Projects', [
    ['Current projects', '/current-projects/'],
    ['Past projects', '/past-projects/'],
    ['Alamosa Riverfront', '/alamosa-riverfront/'],
    ['River safety at the Rio Grande Canal', '/rg-boater-safety/'],
  ]],
  ['Programs', [
    ['Programs overview', '/programs-overview/'],
    ['Streambank stabilization', '/streambank-stabilization/'],
    ['Instream infrastructure', '/instream-infrastructure/'],
    ['Watershed stewardship', '/watershed-stewardship/'],
    ['Outreach and education', '/outreach-and-education/'],
  ]],
  ['Planning', [
    ['Wildfire action plans', '/wildfire-action-plans/'],
    ['Stream management plans', '/stream-management-plans/'],
    ['Lower Rio Grande Study', '/lower-rio-grande-study/'],
    ['Upper Rio Grande Watershed Assessment', '/urg-watershed-assessment/'],
  ]],
  ['Get involved', [
    ['Landowners and irrigators', '/landowners/'],
    ['Volunteer', '/volunteer/'],
    ['Water Leaders Course', '/water-leaders/'],
    ['Rio Reels', '/rio-reels/'],
    ['Support us', '/support-us/'],
  ]],
  ['About', [
    ['About us', '/about-us-1/'],
    ['Contact', '/contact/'],
  ]],
];
export { site };
