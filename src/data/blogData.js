import { licensingBlogs } from './licensingBlogs.js';

// Biogas articles
import Loan from '../pages/blogs/biogas/compressed-biogas-plant-bank-loan-assistance.jsx';
import Machinery from '../pages/blogs/biogas/compressed-biogas-plant-machinery-setup.jsx';
import Feasibility from '../pages/blogs/biogas/compressed-biogas-project-planning-and-feasibility.jsx';
import Subsidies from '../pages/blogs/biogas/compressed-biogas-subsidies-and-incentives.jsx';

import ApprovalCompliance from '../pages/blogs/biogas/compressed-biogas-approval-compliance.jsx';
import DigestateManagement from '../pages/blogs/biogas/compressed-biogas-digestate-by-product-operations.jsx';
import FeedstockSelection from '../pages/blogs/biogas/compressed-biogas-feedstock-selection.jsx';
import LandSiteSelection from '../pages/blogs/biogas/compressed-biogas-land-site-selection.jsx';
import ProjectCostProfitability from '../pages/blogs/biogas/compressed-biogas-project-cost-profitability.jsx';
import ProjectCostExecution from '../pages/blogs/biogas/compressed-biogas-project-cost-execution.jsx';
import RestartBusiness from '../pages/blogs/biogas/compressed-biogas-restart-business.jsx';
import TechnologyVendorSelection from '../pages/blogs/biogas/compressed-biogas-technology-vendor-selection.jsx';
// ---------------------------------------More Pages added of Compressed Biogas--------------------------------
import BiogasInletoutletDesign from "../pages/blogs/biogas/compressed-biogas-inlet-outlet.jsx";
import BiogasPlantWorking from "../pages/blogs/biogas/compressed-biogas-plant-working.jsx";
import BiogasPlantInstallation from "../pages/blogs/biogas/compressed-biogas-plant-installation.jsx";
import FoodWasteBiogasPlantOdorLeakage from "../pages/blogs/biogas/compressed-biogas-food-waste-plant-odor-leakage.jsx.jsx";
import BiogasFoodWasteYield from "../pages/blogs/biogas/compressed-biogas-food-waste-yields.jsx";
import Biogas500KgKitchenWastePlant from "../pages/blogs/biogas/compressed-biogas-500-kg-kitchen-waste-plant.jsx";

// --------------------------------------------------------------------------------------------------------------------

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
import approvalComplianceImage from '../assets/biogas/approvalComplianceImage.png';
import digestateManagementImage from '../assets/biogas/digestateManagementImage.png';
import feedstockSelectionImage from '../assets/biogas/feedstockSelectionImage.png';
import landSiteSelectionImage from '../assets/biogas/landSiteSelectionImage.png';
import projectCostProfitabilityImage from '../assets/biogas/projectCostProfitabilityImage.png';
import projectCostExecutionImage from '../assets/biogas/projectCostExecutionImage.png';
import restartBusinessImage from '../assets/biogas/restartBusinessImage.png';
import technologyVendorSelectionImage from '../assets/biogas/technologyVendorSelectionImage.png';
import compressedBiogasInletOutlet from "../assets/biogas/compressedBiogasInletOutlet.png";
import compressedBiogasPlantWorking from "../assets/biogas/compressedBiogasPlantWorking.png";
import compressedBiogasPlantInstallation from "../assets/biogas/compressedBiogasPlantInstallation.png";
import compressedBiogasFoodWastePlantOdorLeakage from "../assets/biogas/compressedBiogasFoodWastePlantOdorLeakage.png";
import compressedBiogasFoodWasteYield from "../assets/biogas/compressedBiogasFoodWasteYield.png";
import compressedBiogas500KgKitchenWastePlant from "../assets/biogas/compressedBiogas500KgKitchenWastePlant.png";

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

  // -----------------------------------other eight blogs in biogas category---------------------------------------------

  {
    slug: 'compressed-biogas-plant-approval-compliance',
    category: 'biogas',
    title: 'Compressed Biogas Plant Approval & Compliance',
    description:
      'Understand the approval process, regulatory requirements, and compliance considerations for CBG plants.',
    readTime: '10 min read',
    icon: 'leaf',
    coverImage: approvalComplianceImage,
    Component: ApprovalCompliance,
  },
  {
    slug: 'cbg-digestate-byproduct-operations',
    category: 'biogas',
    title:
      'CBG Plant Digestate Management: Turning a By-product into a Planned Revenue and Compliance Stream',
    description:
      'Learn about digestate management strategies, revenue opportunities and compliance considerations.',
    readTime: '11 min read',
    icon: 'leaf',
    coverImage: digestateManagementImage,
    Component: DigestateManagement,
  },
  {
    slug: 'compressed-biogas-plant-feedstock-selection',
    category: 'biogas',
    title: 'Compressed Biogas Plant Feedstock Selection',
    description:
      'Understand feedstock types, selection criteria, and considerations for CBG plant setup.',
    readTime: '9 min read',
    icon: 'leaf',
    coverImage: feedstockSelectionImage,
    Component: FeedstockSelection,
  },
  {
    slug: 'compressed-biogas-plant-land-site-selection',
    category: 'biogas',
    title: 'Compressed Biogas Plant Land & Site Selection',
    description:
      'Understand land requirements, site selection criteria, and regulatory considerations for CBG plant setup.',
    readTime: '8 min read',
    icon: 'map-pin',
    coverImage: landSiteSelectionImage,
    Component: LandSiteSelection,
  },
  {
    slug: 'compressed-biogas-plant-project-cost-profitability',
    category: 'biogas',
    title: 'Compressed Biogas Plant Project Cost & Profitability',
    description:
      'Understand the financial aspects, cost estimation, and profitability analysis for CBG plant projects.',
    readTime: '10 min read',
    icon: 'dollar-sign',
    coverImage: projectCostProfitabilityImage,
    Component: ProjectCostProfitability,
  },
  {
    slug: 'compressed-biogas-project-cost-execution',
    category: 'biogas',
    title: 'Compressed Biogas Project Cost & Execution',
    description:
      'Learn about project cost estimation, execution strategies, and financial planning for CBG plant projects.',
    readTime: '9 min read',
    icon: 'dollar-sign',
    coverImage: projectCostExecutionImage,
    Component: ProjectCostExecution,
  },
  {
    slug: 'compressed-biogas-restart-business',
    category: 'biogas',
    title: 'Compressed Biogas Plant Restart & Business Continuity',
    description:
      'Understand the restart process, business continuity planning, and operational considerations for CBG plants.',
    readTime: '8 min read',
    icon: 'refresh-cw',
    coverImage: restartBusinessImage,
    Component: RestartBusiness,
  },
  {
    slug: 'compressed-biogas-technology-vendor-selection',
    category: 'biogas',
    title: 'Compressed Biogas Technology Vendor Selection',
    description:
      'Explore technology vendor selection, evaluation criteria, and best practices for CBG plant setup.',
    readTime: '9 min read',
    icon: 'factory',
    coverImage: technologyVendorSelectionImage,
    Component: TechnologyVendorSelection,
  },

  // -------------------------------------------------------------------------------------------------------

  // -----------------------------------------------More Blogs added of Compressed Biogas--------------------------------
  {
    slug: 'compressed-biogas-inlet-outlet-design',
    category: 'biogas',
    title: 'Compressed Biogas Plant Inlet & Outlet Design',
    description:
      'Learn about inlet and outlet design considerations, flow management, and operational efficiency for CBG plants.',
    readTime: '10 min read',
    icon: 'settings',
    coverImage: compressedBiogasInletOutlet, 
    Component: BiogasInletoutletDesign,

  },
  {
    slug: 'compressed-biogas-plant-working',
    category: 'biogas',
    title: 'Compressed Biogas Plant Working Principles',
    description:
      'Understand the working principles, operational mechanisms, and efficiency factors for CBG plants.',
    readTime: '12 min read',
    icon: 'cog',
    coverImage: compressedBiogasPlantWorking,
    Component: BiogasPlantWorking,
  },
  {
    slug: 'compressed-biogas-plant-installation',
    category: 'biogas',
    title: 'Compressed Biogas Plant Installation Guide',
    description:
      'Learn about installation procedures, site preparation, and commissioning processes for CBG plants.',
    readTime: '11 min read',
    icon: 'tool',
    coverImage: compressedBiogasPlantInstallation,
    Component: BiogasPlantInstallation,
  },
  {
    slug: 'compressed-biogas-food-waste-plant-odor-leakage',
    category: 'biogas',
    title: 'How Do I Prevent Odor and Leakage Issues in a Food Waste Biogas Plant?',
    description:
      'Learn how to prevent odor, methane leakage and slurry leakage in food waste biogas plants, avoid costly operational mistakes, and start or restart your CBG business with Compliance Mate.',
    readTime: '14 min read',
    icon: 'tool',
    coverImage: compressedBiogasFoodWastePlantOdorLeakage,
    Component: FoodWasteBiogasPlantOdorLeakage,
  },
  {
    slug: 'compressed-biogas-food-waste-yield',
    category: 'biogas',
    title: 'How Much Biogas Is Produced from 1 kg of Food Waste?',
    description:
      'Discover biogas production from 1 kg of food waste, CBG yield calculations, common pitfalls, and how Compliance Mate helps start or restart compressed biogas plants in India.',
    readTime: '14 min read',
    icon: 'tool',
    coverImage: compressedBiogasFoodWasteYield,
    Component: BiogasFoodWasteYield,
  },
  {
    slug: 'compressed-biogas-500-kg-kitchen-waste-plant',
    category: 'biogas',
    title: 'How Can We Set Up a 500 kg Capacity Biogas Plant for Converting Kitchen Waste into Biogas?',
    description:
      'Learn how to install a 500 kg/day kitchen waste biogas plant, estimate biogas production, understand machinery, investment, benefits, government approvals, and how Compliance Mate helps establish or restart biogas projects.',
    readTime: '15 min read',
    icon: 'tool',
    coverImage: compressedBiogas500KgKitchenWastePlant,
    Component: Biogas500KgKitchenWastePlant,
  },


  // ----------------------------------------------------------------------------------------------------------------------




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
