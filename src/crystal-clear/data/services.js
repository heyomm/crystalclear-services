// `enquiryOption` must match one of the options in src/data/enquiry.js.
import installationPhoto from '../assets/service-installation.png.asset.json'
import maintenancePhoto from '../assets/service-maintenance.png.asset.json'
import filterReplacementPhoto from '../assets/service-filter-replacement.png.asset.json'
import repairPhoto from '../assets/service-repair.png.asset.json'

export const services = [
  {
    id: 'repair',
    icon: 'repair',
    image: repairPhoto.url,
    imageAlt: 'Technician repairing a water purifier in a modern kitchen',
    title: 'RO Repairing Service',
    shortTitle: 'RO Repair',
    enquiryOption: 'RO Repair',
    description:
      'Experiencing problems with your RO water purifier? We provide professional RO repair support to identify common issues, address performance problems, and help restore efficient water purification.',
  },
  {
    id: 'filter-replacement',
    icon: 'filter',
    image: filterReplacementPhoto.url,
    imageAlt: 'Technician replacing an RO water purifier filter',
    title: 'RO Filter Replacement Service',
    shortTitle: 'Filter Replacement',
    enquiryOption: 'RO Filter Replacement',
    description:
      'Keep your water purifier functioning effectively with suitable filter and membrane replacement. We help identify replacement requirements according to your RO model and filter condition.',
  },
  {
    id: 'maintenance',
    icon: 'maintenance',
    image: maintenancePhoto.url,
    imageAlt: 'Technician performing maintenance on an RO water purifier',
    title: 'RO Maintenance Service',
    shortTitle: 'RO Maintenance',
    enquiryOption: 'RO Maintenance',
    description:
      'Regular maintenance helps keep your RO purifier working efficiently. Our maintenance service focuses on checking system condition, identifying potential issues, and supporting consistent performance.',
  },
  {
    id: 'installation',
    icon: 'installation',
    image: installationPhoto.url,
    imageAlt: 'Technician installing a wall-mounted water purifier',
    title: 'RO Installation Service',
    shortTitle: 'RO Installation',
    enquiryOption: 'RO Installation',
    description:
      'Get professional RO water purifier installation for your home or workplace. We help with suitable placement, system setup, and installation checks for reliable operation.',
  },
]
