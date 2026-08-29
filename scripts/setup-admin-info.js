require('dotenv').config();
const mongoose = require('mongoose');
const AdminInfo = require('../src/models/AdminInfo').default || require('../src/models/AdminInfo');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/docprint';

async function setupAdminInfo() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Admin information data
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

    // Check if admin info already exists
    const existingAdmin = await AdminInfo.findOne({ isActive: true });

    if (existingAdmin) {
      // Update existing admin
      const updatedAdmin = await AdminInfo.findByIdAndUpdate(
        existingAdmin._id,
        adminInfoData,
        { new: true, runValidators: true }
      );
      console.log('✅ Admin information updated successfully!');
      console.log('📋 Updated admin info:', JSON.stringify(updatedAdmin, null, 2));
    } else {
      // Create new admin
      const admin = new AdminInfo(adminInfoData);
      await admin.save();
      console.log('✅ Admin information created successfully!');
      console.log('📋 Created admin info:', JSON.stringify(admin, null, 2));
    }

    console.log('\n✨ Setup completed successfully!');
  } catch (error) {
    console.error('❌ Error setting up admin info:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

setupAdminInfo();

