/** Contact details supplied directly by Trade Minds Groups. Keep the local dialling prefix out of E.164. */
export const office = {
  name: 'Trade Minds Groups',
  url: 'https://trademindsgroups.com/',
  domain: 'trademindsgroups.com',
  phone: '+91 81221 76424',
  tel: 'tel:+918122176424',
  street: 'No. 40, Periyar Nagar East',
  area: 'Masakalipalayam, Uppilipalayam Post',
  city: 'Coimbatore',
  region: 'Tamil Nadu',
  postcode: '641015',
};
export const officeAddress = [office.street, office.area, office.city, office.region + ' ' + office.postcode, 'India'].join(', ');
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(officeAddress);
