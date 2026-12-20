const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Company = require('./src/models/Company');
const Job = require('./src/models/Job');

dotenv.config({ path: path.join(__dirname, '.env') });

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteMany({});
  await Company.deleteMany({});
  await Job.deleteMany({});

  const studentUser = await User.create({
    name: 'Student One',
    email: 'student@campus.com',
    password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
    role: 'student'
  });

  const adminUser = await User.create({
    name: 'Campus Admin',
    email: 'admin@campus.com',
    password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
    role: 'admin'
  });

  const wiproUser = await User.create({
  name: 'Wipro',
  email: 'careers@wipro.com',
  password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
  role: 'company'
});

const infosysUser = await User.create({
  name: 'Infosys',
  email: 'careers@infosys.com',
  password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
  role: 'company'
});

const tcsUser = await User.create({
  name: 'TCS',
  email: 'careers@tcs.com',
  password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
  role: 'company'
});

const cognizantUser = await User.create({
  name: 'Cognizant',
  email: 'careers@cognizant.com',
  password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
  role: 'company'
});

const accentureUser = await User.create({
  name: 'Accenture',
  email: 'careers@accenture.com',
  password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
  role: 'company'
});

const hclUser = await User.create({
  name: 'HCLTech',
  email: 'careers@hcltech.com',
  password: '$2a$10$uACm6B4xFvQITw7j3E6c7.3lNlzDE7zTj7raS9FhJc9fKfPo6SiXq',
  role: 'company'
});
const wipro = await Company.create({
  userId: wiproUser._id,
  companyName: 'Wipro',
  location: 'Bangalore',
  website: 'https://www.wipro.com',
  description: 'Wipro is a leading global information technology, consulting, and business process services company.'
});

const infosys = await Company.create({
  userId: infosysUser._id,
  companyName: 'Infosys',
  location: 'Pune',
  website: 'https://www.infosys.com',
  description: 'Infosys is a global leader in next-generation digital services and consulting.'
});

const tcs = await Company.create({
  userId: tcsUser._id,
  companyName: 'TCS',
  location: 'Chennai',
  website: 'https://www.tcs.com',
  description: 'Tata Consultancy Services provides IT services, consulting, and business solutions worldwide.'
});

const cognizant = await Company.create({
  userId: cognizantUser._id,
  companyName: 'Cognizant',
  location: 'Hyderabad',
  website: 'https://www.cognizant.com',
  description: 'Cognizant helps businesses modernize technology and transform digital operations.'
});

const accenture = await Company.create({
  userId: accentureUser._id,
  companyName: 'Accenture',
  location: 'Bangalore',
  website: 'https://www.accenture.com',
  description: 'Accenture is a global professional services company specializing in digital, cloud, and security.'
});

const hcl = await Company.create({
  userId: hclUser._id,
  companyName: 'HCLTech',
  location: 'Noida',
  website: 'https://www.hcltech.com',
  description: 'HCLTech delivers innovative technology solutions and digital transformation services.'
});
await Job.create({
  companyId: wipro._id,
  title: 'Software Engineer',
  description: 'Develop and maintain software applications using modern technologies.',
  requiredSkills: ['Java', 'SQL', 'Git'],
  qualification: 'BE/BTech CSE/IT',
  package: '8 LPA',
  location: 'Bangalore',
  jobType: 'Full Time',
  lastDate: new Date('2026-11-20')
});

await Job.create({
  companyId: infosys._id,
  title: 'Data Analyst',
  description: 'Analyze business data and create reports for decision making.',
  requiredSkills: ['SQL', 'Python', 'Excel'],
  qualification: 'Any graduate with analytics knowledge',
  package: '6 LPA',
  location: 'Pune',
  jobType: 'Internship',
  lastDate: new Date('2026-10-15')
});

await Job.create({
  companyId: tcs._id,
  title: 'Java Developer',
  description: 'Develop enterprise applications using Java and Spring Boot.',
  requiredSkills: ['Java', 'Spring Boot', 'MySQL'],
  qualification: 'BE/BTech CSE/IT',
  package: '7 LPA',
  location: 'Chennai',
  jobType: 'Full Time',
  lastDate: new Date('2026-12-15')
});

await Job.create({
  companyId: cognizant._id,
  title: 'Cloud Engineer',
  description: 'Deploy and manage cloud infrastructure using AWS services.',
  requiredSkills: ['AWS', 'Linux', 'Docker'],
  qualification: 'BE/BTech',
  package: '9 LPA',
  location: 'Hyderabad',
  jobType: 'Full Time',
  lastDate: new Date('2026-12-20')
});

await Job.create({
  companyId: accenture._id,
  title: 'Full Stack Developer',
  description: 'Build frontend and backend applications using MERN stack.',
  requiredSkills: ['React', 'Node.js', 'MongoDB'],
  qualification: 'BE/BTech CSE/IT',
  package: '8.5 LPA',
  location: 'Bangalore',
  jobType: 'Full Time',
  lastDate: new Date('2026-12-31')
});

await Job.create({
  companyId: hcl._id,
  title: 'UI/UX Designer',
  description: 'Design modern user interfaces and improve user experience.',
  requiredSkills: ['Figma', 'HTML', 'CSS'],
  qualification: 'Any graduate',
  package: '7 LPA',
  location: 'Noida',
  jobType: 'Full Time',
  lastDate: new Date('2026-11-15')
});

 console.log('✅ Seed data inserted');
await mongoose.disconnect();
console.log('✅ MongoDB disconnected');
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
