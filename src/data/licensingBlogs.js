import Blog0, { article as a0 } from '../pages/blogs/licensing-certification/consent-to-establish-cte-guide-india.jsx';
import Blog1, { article as a1 } from '../pages/blogs/licensing-certification/consent-to-operate-cto-guide-india.jsx';
import Blog2, { article as a2 } from '../pages/blogs/licensing-certification/hazardous-waste-authorization-guide-india.jsx';
import Blog3, { article as a3 } from '../pages/blogs/licensing-certification/epr-registration-india-guide.jsx';

import cteCover from '../assets/licenseandcertification/consentToEstablishImage.png';
import ctoCover from '../assets/licenseandcertification/consentToOperateImage.png';
import hazardousWasteCover from '../assets/licenseandcertification/hazardousWasteAuthorizationImage.png';
import eprCover from '../assets/licenseandcertification/eprRegistrationInIndiaImage.png';

export const licensingBlogs = [
  {
    slug: a0.slug,
    category: 'licensing-certification',
    title: a0.title,
    description: a0.description,
    readTime: a0.readTime,
    icon: a0.icon,
    coverImage: cteCover,
    Component: Blog0,
  },
  {
    slug: a1.slug,
    category: 'licensing-certification',
    title: a1.title,
    description: a1.description,
    readTime: a1.readTime,
    icon: a1.icon,
    coverImage: ctoCover,
    Component: Blog1,
  },
  {
    slug: a2.slug,
    category: 'licensing-certification',
    title: a2.title,
    description: a2.description,
    readTime: a2.readTime,
    icon: a2.icon,
    coverImage: hazardousWasteCover,
    Component: Blog2,
  },
  {
    slug: a3.slug,
    category: 'licensing-certification',
    title: a3.title,
    description: a3.description,
    readTime: a3.readTime,
    icon: a3.icon,
    coverImage: eprCover,
    Component: Blog3,
  },
];