/**
 * Script to save admin information to the database
 * Run this script to populate admin information from the provided data
 */

require('dotenv').config({ path: '.env.local' });

const adminInfoData = {
  name: 'DocPrinter Service',
  email: 'adityapandey.dev.in@gmail.com',
  phone: '7060179070',
  website: 'https://adityapandey-dev.github.io',
  address: 'Laldath',
  city: 'Haldwani',
  state: 'Uttarakhand',
  pincode: '263139',
  country: 'India',
  socialMedia: {
    linkedin: 'https://www.linkedin.com/in/adityapandey-dev/',
  },
  businessHours: {
    monday: '9-5',
    tuesday: '9-5',
    wednesday: '9-5',
    thursday: '9-5',
    friday: '9-5',
    saturday: '9-5',
    sunday: 'Closed',
  },
  description: 'DocPrinter Service offers professional printing services including color prints, B/W prints, binding, and document templates. Fast, reliable, and affordable printing solutions for college students and professionals.',
  logo: '/logo.png',
  favicon: '/logo.png',
  seoTitle: 'DocPrinter - Professional Printing Services',
  seoDescription: 'DocPrinter offers professional printing services including color prints, B/W prints, binding, and document templates.',
  seoKeywords: 'docprinter, printing service, print shop, document printing',
  ogImage: '/logo.png',
  isActive: true,
};

console.log('📋 Admin Information Data:');
console.log(JSON.stringify(adminInfoData, null, 2));
console.log('\n💡 To save this data, you can:');
console.log('1. Use the admin panel at /admin/info');
console.log('2. Or use the API endpoint POST /api/admin/info with this JSON data');
console.log('\n📝 Note: Logo and Favicon URLs appear to be Google search URLs.');
console.log('   Consider updating them to direct image URLs for better performance.');

