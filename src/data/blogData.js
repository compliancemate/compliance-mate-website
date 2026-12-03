
import { licensingBlogs } from './licensingBlogs.js';

// Biogas articles
import Loan from '../pages/blogs/biogas/compressed-biogas-plant-bank-loan-assistance.jsx';
import Machinery from '../pages/blogs/biogas/compressed-biogas-plant-machinery-setup.jsx';
import Feasibility from '../pages/blogs/biogas/compressed-biogas-project-planning-and-feasibility.jsx';
import Subsidies from '../pages/blogs/biogas/compressed-biogas-subsidies-and-incentives.jsx';

// Lithium articles
import LithiumManufacturingBlueprint from '../pages/blogs/Lithium/lithium-ion-manufacturing-master-blueprint.jsx';
import LithiumComplianceCertification from '../pages/blogs/Lithium/lithium-ion-battery-compliance-certification.jsx';
import LithiumBatteryMarketAnalysis from '../pages/blogs/Lithium/lithium-battery-market-analysis.jsx';

// Used Oil Recycling articles

import UsedOilSetup from '../pages/blogs/usedoil/used-oil-recycling-plant-setup.jsx';
import UsedOilCompliance from '../pages/blogs/usedoil/used-oil-recycling-compliance-certification.jsx';
import UsedOilMarket from '../pages/blogs/usedoil/used-oil-recycling-market-analysis.jsx';

// --------------------------------------------------------------------------------------------------

import bankLoanAssistanceImage from '../assets/biogas/bankLoanAssistanceImage.png';
import mechinaryAndSetupImage from '../assets/biogas/mechinaryAndSetupImage.png';
import planningAndFeasibilityImage from '../assets/biogas/planningAndFeasiblityImage.png';
import subsidiesAndIncentivesImage from '../assets/biogas/subsidiesAndIncentivesImage.png';

// --------------------------------------------------------------------------------------------------

// used oil recycling blog images
import usedOilrecyclingSetupImage from '../assets/usedoil/usedOilRecyclingSetupImage.png';
import usedOilRecyclingComplianceCertificationImage from '../assets/usedoil/usedOilComplianceCertificationImage.png';
import usedOilRecyclingMarketAnalysisImage from '../assets/usedoil/usedOilRecyclingMarketImage.png';
// ---------------------------------------------------------------------------------------------
// lithium blog images
import lithiumManufacturingBlueprintImage from '../assets/lithium/lithiumIonBatteryManufacturingImage.png';
import lithiumComplianceCertificationImage from '../assets/lithium/lithiumIonBatteryComplianceCertificationImage.png';
import lithiumBatteryMarketAnalysisImage from '../assets/lithium/lithiumBatteryRecyclingMarketImage.png';

// -------------------------------------------------------------------------------------------------------




export const categories = [
  {
    slug: 'biogas',
    title: 'Biogas',
    description:
      'Practical guidance on CBG plant planning, machinery, financing and incentives.',
  },
  {
    slug: 'licensing-certification',
    title: 'License & Certification',
    description:
      'Environmental approvals, industrial licensing and compliance resources.',
  },
  {
    slug: 'lithium',
    title: 'Lithium',
    description:
      'Guides to lithium-ion battery manufacturing, technology, plant setup and compliance.',
  },
  {
    slug: 'used-oil',
    title: 'Used Oil',
    description: 'Guides to used oil plant setup, compliance and the Indian recycling market.',
  },
];

// ------------------------------------------------------------------------------------------------


// -----------------------------------------------------------------------------------------------

export const blogs = [
  {
    slug: 'compressed-biogas-plant-bank-loan-assistance',
    category: 'biogas',
    title: 'Compressed Biogas Plant Bank Loan Assistance',
    description:
      'Explore CBG financing, lender requirements, documentation and project finance assistance.',
    readTime: '8 min read',
    icon: 'finance',
    coverImage: bankLoanAssistanceImage,
    Component: Loan,
  },
  {
    slug: 'compressed-biogas-plant-machinery-setup',
    category: 'biogas',
    title: 'Compressed Biogas Plant Machinery and Setup',
    description:
      'Understand feedstock handling, anaerobic digestion, gas upgrading and machinery selection.',
    readTime: '10 min read',
    icon: 'factory',
    coverImage: mechinaryAndSetupImage,
    Component: Machinery,
  },
  {
    slug: 'compressed-biogas-project-planning-and-feasibility',
    category: 'biogas',
    title: 'Compressed Biogas Project Planning and Feasibility',
    description:
      'Explore feedstock assessment, bankable DPR preparation and technical and financial feasibility.',
    readTime: '12 min read',
    icon: 'plan',
    coverImage: planningAndFeasibilityImage,
    Component: Feasibility,
  },
  {
    slug: 'compressed-biogas-subsidies-and-incentives',
    category: 'biogas',
    title: 'Compressed Biogas Subsidies and Incentives',
    description:
      'Learn about government incentive frameworks, eligibility and support considerations.',
    readTime: '9 min read',
    icon: 'leaf',
    coverImage: subsidiesAndIncentivesImage,
    Component: Subsidies,
  },

  // Lithium articles

  {
    slug: 'lithium-ion-manufacturing-master-blueprint',
    category: 'lithium',
    title: 'Lithium-Ion Battery Manufacturing: Master Blueprint',
    description:
      'Explore lithium-ion battery manufacturing, machinery, cell chemistry, plant setup and regulatory compliance.',
    readTime: '14 min read',
    icon: 'factory',
    coverImage: lithiumManufacturingBlueprintImage,
    Component: LithiumManufacturingBlueprint,
  },
  {
    slug: 'lithium-ion-battery-compliance-certification',
    category: 'lithium',
    title: 'Lithium-Ion Battery Compliance & Certification Guide',
    description:
      'Learn about BIS certification, EV battery standards, CTE/CTO approvals and CPCB EPR compliance.',
    readTime: '12 min read',
    icon: 'plan',
    coverImage: lithiumComplianceCertificationImage,
    Component: LithiumComplianceCertification,
  },
  {
    slug: 'lithium-battery-market-analysis',
    category: 'lithium',
    title: 'Lithium Battery Recycling Market Analysis in India',
    description:
      'Explore battery collection strategies, recycling markets and future EV battery opportunities.',
    readTime: '10 min read',
    icon: 'finance',
    coverImage: lithiumBatteryMarketAnalysisImage,
    Component: LithiumBatteryMarketAnalysis,
  },

  // used oil articles

  {
    slug: 'used-oil-recycling-plant-setup',
    category: 'used-oil',
    title: 'Used Oil Recycling Plant Setup in India',
    description: 'Plan your plant, assess reusable assets, compare machinery and prepare a bankable DPR.',
    coverImage: usedOilrecyclingSetupImage,
    Component: UsedOilSetup,
  },
  {
    slug: 'used-oil-recycling-compliance-certification',
    category: 'used-oil',
    title: 'Used Oil Compliance & Certification in India',
    description: 'Understand plant consents, hazardous waste authorisation and CPCB recycler registration.',
    coverImage: usedOilRecyclingComplianceCertificationImage,
    Component: UsedOilCompliance,
  },
  {
    slug: 'used-oil-recycling-market-analysis',
    category: 'used-oil',
    title: 'India’s Used Oil Recycling Market',
    description: 'Assess local feedstock supply, base oil buyers, EPR demand and project economics.',
    coverImage: usedOilRecyclingMarketAnalysisImage,
    Component: UsedOilMarket,
  },

  ...licensingBlogs,
];
