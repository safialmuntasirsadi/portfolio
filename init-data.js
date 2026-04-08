// This script initializes the backend with data from your existing HTML
// Run this once after starting the server to populate initial data

const fs = require('fs');
const bcrypt = require('bcryptjs');

const initialData = {
    admin: {
        username: 'admin',
        password: bcrypt.hashSync('admin123', 10)
    },
    profile: {
        name: 'Safial Muntasir Sadi',
        title: 'Transforming Agriculture',
        subtitle: 'Data Analyst | Environmental Advocate',
        badge: 'Available for Research Collaboration',
        bio: 'Passionate agricultural researcher dedicated to sustainable farming practices and data-driven solutions.',
        email: 'safial.sadi@example.com',
        phone: '+880 1234567890',
        location: 'Bangladesh',
        profileImage: 'assets/images/personal/my photo 2.jpeg'
    },
    stats: {
        publications: '15+',
        projects: '30+',
        experience: '5+'
    },
    about: {
        text: 'Dedicated agricultural researcher with expertise in sustainable farming, data analysis, and environmental conservation.',
        image: 'assets/images/personal/my photo 2.jpeg'
    },
    publications: [
        {
            id: '1',
            title: 'Sustainable Agriculture Practices in Bangladesh',
            journal: 'Journal of Agricultural Science',
            year: '2023',
            description: 'Research on sustainable farming methods and their impact on crop yield.',
            badge: 'Featured',
            link: '#'
        },
        {
            id: '2',
            title: 'Impact of Climate Change on Rice Production',
            journal: 'Environmental Research Letters',
            year: '2023',
            description: 'Analyzing climate patterns and their effects on rice cultivation.',
            badge: 'Recent',
            link: '#'
        },
        {
            id: '3',
            title: 'Data-Driven Approach to Crop Management',
            journal: 'Smart Agriculture Journal',
            year: '2022',
            description: 'Using data analytics to optimize crop management strategies.',
            link: '#'
        }
    ],
    achievements: [
        {
            id: '1',
            title: 'Best Research Paper Award',
            organization: 'International Agricultural Conference',
            date: '2023',
            description: 'Recognized for outstanding research in sustainable agriculture.',
            icon: 'fa-trophy'
        },
        {
            id: '2',
            title: 'Young Researcher Award',
            organization: 'Bangladesh Agricultural Society',
            date: '2022',
            description: 'Honored for innovative contributions to agricultural research.',
            icon: 'fa-medal'
        },
        {
            id: '3',
            title: 'Excellence in Data Analysis',
            organization: 'Data Science Institute',
            date: '2021',
            description: 'Awarded for exceptional work in agricultural data analytics.',
            icon: 'fa-award'
        }
    ],
    leadership: [
        {
            id: '1',
            title: 'Research Team Leader',
            organization: 'Agricultural Research Institute',
            period: '2022 - Present',
            description: 'Leading a team of researchers in sustainable agriculture projects.',
            icon: 'fa-users'
        },
        {
            id: '2',
            title: 'Volunteer Coordinator',
            organization: 'Environmental Conservation Group',
            period: '2020 - 2022',
            description: 'Organized community programs for environmental awareness.',
            icon: 'fa-hands-helping'
        },
        {
            id: '3',
            title: 'Student Mentor',
            organization: 'University Agricultural Department',
            period: '2021 - Present',
            description: 'Mentoring undergraduate students in research methodology.',
            icon: 'fa-chalkboard-teacher'
        }
    ],
    expertise: [
        {
            id: '1',
            title: 'Sustainable Agriculture',
            description: 'Expertise in eco-friendly farming techniques and soil conservation.',
            icon: 'fa-leaf'
        },
        {
            id: '2',
            title: 'Data Analytics',
            description: 'Advanced data analysis for agricultural decision-making.',
            icon: 'fa-chart-line'
        },
        {
            id: '3',
            title: 'Research Methodology',
            description: 'Comprehensive knowledge of scientific research methods.',
            icon: 'fa-flask'
        },
        {
            id: '4',
            title: 'Environmental Science',
            description: 'Understanding of ecological systems and conservation.',
            icon: 'fa-globe'
        }
    ],
    gallery: [
        { id: '1', url: 'assets/images/personal/IMG-20260122-WA0000.jpg', title: 'Field Research 1' },
        { id: '2', url: 'assets/images/personal/IMG-20260122-WA0001.jpg', title: 'Field Research 2' },
        { id: '3', url: 'assets/images/personal/IMG-20260122-WA0002.jpg', title: 'Field Research 3' },
        { id: '4', url: 'assets/images/personal/IMG-20260122-WA0003.jpg', title: 'Field Research 4' },
        { id: '5', url: 'assets/images/personal/IMG-20260122-WA0004.jpg', title: 'Field Research 5' },
        { id: '6', url: 'assets/images/personal/IMG-20260122-WA0005.jpg', title: 'Field Research 6' }
    ]
};

// Write to file
fs.writeFileSync('./portfolio-data.json', JSON.stringify(initialData, null, 2));
console.log('✅ Initial data has been created in portfolio-data.json');
console.log('🚀 You can now start the server with: npm start');
console.log('🔐 Login credentials: username: admin | password: admin123');
