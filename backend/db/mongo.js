const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jobspider';

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});
const Counter = mongoose.models.Counter || mongoose.model('Counter', counterSchema);

async function getNextSequence(name) {
  const doc = await Counter.findByIdAndUpdate(
    name,
    { $inc: { seq: 1 } },
    { returnDocument: 'after', upsert: true }
  );
  return doc.seq;
}

const adminSchema = new mongoose.Schema(
  {
    adminid: { type: Number, unique: true, index: true },
    adminname: { type: String, default: 'Admin' },
    emailid: { type: String, unique: true, required: true },
    mobileno: { type: String, default: null },
    password: { type: String, required: true },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const userSchema = new mongoose.Schema(
  {
    userid: { type: Number, unique: true, index: true },
    mobileno: { type: String, sparse: true, unique: true },
    emailaddress: { type: String, unique: true, required: true },
    password: { type: String, default: null },
    username: { type: String, default: null },
    picture: { type: String, default: null },
    google_id: { type: String, default: null },
    resume_url: { type: String, default: null },
    headline: { type: String, default: null },
    skills: { type: String, default: null },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const stateSchema = new mongoose.Schema({
  stateid: { type: Number, unique: true, index: true },
  statename: { type: String, required: true },
});

const citySchema = new mongoose.Schema({
  cityid: { type: Number, unique: true, index: true },
  stateid: { type: Number, required: true, index: true },
  cityname: { type: String, required: true },
});

const categorySchema = new mongoose.Schema({
  categoryid: { type: Number, unique: true, index: true },
  categoryname: { type: String, required: true },
  categorypicture: { type: String, default: 'category.png' },
});

const subcategorySchema = new mongoose.Schema({
  subcategoryid: { type: Number, unique: true, index: true },
  categoryid: { type: Number, required: true, index: true },
  subcategoryname: { type: String, required: true },
  subcategorypicture: { type: String, default: 'subcategory.png' },
});

const companySchema = new mongoose.Schema(
  {
    companyid: { type: Number, unique: true, index: true },
    companyname: { type: String, required: true },
    companyowner: { type: String, default: '' },
    companyaddress: { type: String, default: '' },
    stateid: { type: Number, default: null },
    cityid: { type: Number, default: null },
    emailid: { type: String, default: '' },
    mobileno: { type: String, default: '' },
    contactperson: { type: String, default: '' },
    aboutcompany: { type: String, default: '' },
    registrationno: { type: String, default: '' },
    pancard: { type: String, default: '' },
    password: { type: String, default: null },
    verified: { type: String, default: 'Unverified' },
    logo: { type: String, default: 'spider.png' },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const requiredSkillSchema = new mongoose.Schema({
  skillid: { type: Number, unique: true, index: true },
  categoryid: { type: Number, default: null },
  subcategoryid: { type: Number, default: null },
  skills: { type: String, required: true },
});

const companyJobSchema = new mongoose.Schema(
  {
    jobid: { type: Number, unique: true, index: true },
    companyid: { type: Number, required: true, index: true },
    categoryid: { type: Number, required: true, index: true },
    subcategoryid: { type: Number, required: true, index: true },
    skills: { type: String, default: '' },
    educationqualification: { type: String, default: '' },
    benifits: { type: String, default: '' },
    experience: { type: String, default: '0-2' },
    jobdeatails: { type: String, default: '' },
    jobtype: { type: String, default: '' },
    minsalary: { type: Number, default: 0 },
    maxsalary: { type: Number, default: 0 },
    schedule: { type: String, default: 'Full-time' },
    worklocationcity: { type: String, default: '' },
    supplementalpay: { type: String, default: '' },
    postdate: { type: Date, default: Date.now },
    applicationdeadline: { type: Date, default: () => new Date(Date.now() + 30 * 86400000) },
    expectedstart: { type: Date, default: () => new Date(Date.now() + 45 * 86400000) },
    applicationquestion: { type: String, default: '' },
    contactperson: { type: String, default: '' },
    emailaddress: { type: String, default: '' },
    mobileno: { type: String, default: '' },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const jobApplicationSchema = new mongoose.Schema({
  applicationid: { type: Number, unique: true, index: true },
  jobid: { type: Number, required: true, index: true },
  userid: { type: Number, required: true, index: true },
  user_email: { type: String, default: '' },
  user_phone: { type: String, default: '' },
  resume_url: { type: String, default: '' },
  status: { type: String, default: 'Applied' },
  applied_at: { type: Date, default: Date.now },
});

const savedJobSchema = new mongoose.Schema({
  savedid: { type: Number, unique: true, index: true },
  jobid: { type: Number, required: true, index: true },
  userid: { type: Number, required: true, index: true },
  saved_at: { type: Date, default: Date.now },
});
savedJobSchema.index({ userid: 1, jobid: 1 }, { unique: true });

const Admin = mongoose.models.Admin || mongoose.model('Admin', adminSchema, 'jobspider_admin');
const User = mongoose.models.User || mongoose.model('User', userSchema, 'users');
const State = mongoose.models.State || mongoose.model('State', stateSchema, 'state');
const City = mongoose.models.City || mongoose.model('City', citySchema, 'city');
const Category = mongoose.models.Category || mongoose.model('Category', categorySchema, 'category');
const SubCategory = mongoose.models.SubCategory || mongoose.model('SubCategory', subcategorySchema, 'subcategory');
const Company = mongoose.models.Company || mongoose.model('Company', companySchema, 'companies');
const RequiredSkill = mongoose.models.RequiredSkill || mongoose.model('RequiredSkill', requiredSkillSchema, 'requiredskills');
const CompanyJob = mongoose.models.CompanyJob || mongoose.model('CompanyJob', companyJobSchema, 'company_jobs');
const JobApplication = mongoose.models.JobApplication || mongoose.model('JobApplication', jobApplicationSchema, 'job_applications');
const SavedJob = mongoose.models.SavedJob || mongoose.model('SavedJob', savedJobSchema, 'saved_jobs');

async function seedIfEmpty() {
  if ((await State.countDocuments()) === 0) {
    await State.insertMany([
      { stateid: 1, statename: 'Madhya Pradesh' },
      { stateid: 2, statename: 'Maharashtra' },
      { stateid: 3, statename: 'Delhi' },
      { stateid: 4, statename: 'Karnataka' },
      { stateid: 5, statename: 'Tamil Nadu' },
      { stateid: 6, statename: 'Uttar Pradesh' },
      { stateid: 7, statename: 'Telangana' },
    ]);
    await Counter.findByIdAndUpdate('stateid', { seq: 7 }, { upsert: true });
  }

  if ((await City.countDocuments()) === 0) {
    await City.insertMany([
      { cityid: 1, stateid: 1, cityname: 'Gwalior' },
      { cityid: 2, stateid: 1, cityname: 'Bhopal' },
      { cityid: 3, stateid: 1, cityname: 'Indore' },
      { cityid: 4, stateid: 2, cityname: 'Mumbai' },
      { cityid: 5, stateid: 2, cityname: 'Pune' },
      { cityid: 6, stateid: 3, cityname: 'New Delhi' },
      { cityid: 7, stateid: 4, cityname: 'Bengaluru' },
      { cityid: 8, stateid: 5, cityname: 'Chennai' },
      { cityid: 9, stateid: 6, cityname: 'Noida' },
      { cityid: 10, stateid: 7, cityname: 'Hyderabad' },
    ]);
    await Counter.findByIdAndUpdate('cityid', { seq: 10 }, { upsert: true });
  }

  if ((await Category.countDocuments()) === 0) {
    await Category.insertMany([
      { categoryid: 1, categoryname: 'Information Technology (IT)', categorypicture: 'category.png' },
      { categoryid: 2, categoryname: 'Sales & Marketing', categorypicture: 'category.png' },
      { categoryid: 3, categoryname: 'Finance & Accounting', categorypicture: 'category.png' },
      { categoryid: 4, categoryname: 'Human Resources (HR)', categorypicture: 'category.png' },
      { categoryid: 5, categoryname: 'Design & Creative', categorypicture: 'category.png' },
    ]);
    await Counter.findByIdAndUpdate('categoryid', { seq: 5 }, { upsert: true });
  }

  if ((await SubCategory.countDocuments()) === 0) {
    await SubCategory.insertMany([
      { subcategoryid: 1, categoryid: 1, subcategoryname: 'Full Stack Web Development', subcategorypicture: 'subcategory.png' },
      { subcategoryid: 2, categoryid: 1, subcategoryname: 'Data Science & Analytics', subcategorypicture: 'subcategory.png' },
      { subcategoryid: 3, categoryid: 2, subcategoryname: 'Digital Marketing & SEO', subcategorypicture: 'subcategory.png' },
      { subcategoryid: 4, categoryid: 2, subcategoryname: 'Business Development & Sales', subcategorypicture: 'subcategory.png' },
      { subcategoryid: 5, categoryid: 3, subcategoryname: 'Accounting & Taxation', subcategorypicture: 'subcategory.png' },
      { subcategoryid: 6, categoryid: 4, subcategoryname: 'Talent Acquisition & HR', subcategorypicture: 'subcategory.png' },
      { subcategoryid: 7, categoryid: 5, subcategoryname: 'UI/UX & Graphic Design', subcategorypicture: 'subcategory.png' },
    ]);
    await Counter.findByIdAndUpdate('subcategoryid', { seq: 7 }, { upsert: true });
  }

  if ((await RequiredSkill.countDocuments()) === 0) {
    await RequiredSkill.insertMany([
      { skillid: 1, categoryid: 1, subcategoryid: 1, skills: 'Full Stack Developer (MERN / Java / Python)' },
      { skillid: 2, categoryid: 1, subcategoryid: 1, skills: 'Frontend Developer (React.js / Next.js)' },
      { skillid: 3, categoryid: 1, subcategoryid: 1, skills: 'Backend Developer (Node.js / Express / Java)' },
      { skillid: 4, categoryid: 1, subcategoryid: 2, skills: 'Data Analyst & SQL' },
      { skillid: 5, categoryid: 2, subcategoryid: 3, skills: 'Digital Marketing & Performance Ads' },
      { skillid: 6, categoryid: 2, subcategoryid: 4, skills: 'Sales Executive & Client Relations' },
      { skillid: 7, categoryid: 3, subcategoryid: 5, skills: 'Accountant & Tally / GST' },
      { skillid: 8, categoryid: 4, subcategoryid: 6, skills: 'HR Executive & Recruitment' },
      { skillid: 9, categoryid: 5, subcategoryid: 7, skills: 'UI/UX Designer (Figma / Adobe XD)' },
    ]);
    await Counter.findByIdAndUpdate('skillid', { seq: 9 }, { upsert: true });
  }

  const companyPassword = process.env.INITIAL_COMPANY_PASSWORD || 'company123456';
  const hashedCompanyPw = await bcrypt.hash(companyPassword, 12);

  if ((await Company.countDocuments()) === 0) {
    await Company.insertMany([
      { companyid: 1, companyname: 'TechCorp India', companyowner: 'Rajesh Kumar', companyaddress: 'Manyata Tech Park, Bengaluru', stateid: 4, cityid: 7, emailid: 'hr@techcorp.com', mobileno: '9876543210', contactperson: 'Priya Sharma', aboutcompany: 'Leading Indian technology company specializing in cloud and enterprise software.', password: hashedCompanyPw, verified: 'Verified', logo: 'spider.png' },
      { companyid: 2, companyname: 'FinanceHub India', companyowner: 'Amit Patel', companyaddress: 'BKC, Mumbai', stateid: 2, cityid: 4, emailid: 'careers@financehub.com', mobileno: '9876543211', contactperson: 'Neha Gupta', aboutcompany: 'Financial services company providing corporate accounting, GST, and advisory.', password: hashedCompanyPw, verified: 'Verified', logo: 'spider.png' },
      { companyid: 3, companyname: 'CreativeDesign Studio', companyowner: 'Vikram Singh', companyaddress: 'Connaught Place, New Delhi', stateid: 3, cityid: 6, emailid: 'jobs@creativedesign.com', mobileno: '9876543212', contactperson: 'Anita Desai', aboutcompany: 'Product design studio specializing in UI/UX and brand systems.', password: hashedCompanyPw, verified: 'Verified', logo: 'spider.png' },
      { companyid: 4, companyname: 'SalesPro Solutions', companyowner: 'Suresh Reddy', companyaddress: 'Guindy, Chennai', stateid: 5, cityid: 8, emailid: 'hiring@salespro.com', mobileno: '9876543213', contactperson: 'Kavitha Raj', aboutcompany: 'Enterprise B2B sales and growth solutions across South India.', password: hashedCompanyPw, verified: 'Verified', logo: 'spider.png' },
      { companyid: 5, companyname: 'HR Connect', companyowner: 'Meena Krishnan', companyaddress: 'Hinjewadi, Pune', stateid: 2, cityid: 5, emailid: 'recruitment@hrconnect.com', mobileno: '9876543214', contactperson: 'Lakshmi Narayan', aboutcompany: 'Talent acquisition and people-operations partner for Indian startups.', password: hashedCompanyPw, verified: 'Verified', logo: 'spider.png' },
      { companyid: 6, companyname: 'InnovateTech Solutions', companyowner: 'Anand Mehta', companyaddress: 'HITEC City, Hyderabad', stateid: 7, cityid: 10, emailid: 'careers@innovatetech.com', mobileno: '9876543215', contactperson: 'Sunita Rao', aboutcompany: 'AI and machine learning engineering firm building scalable SaaS tools.', password: hashedCompanyPw, verified: 'Verified', logo: 'spider.png' },
    ]);
    await Counter.findByIdAndUpdate('companyid', { seq: 6 }, { upsert: true });
  } else {
    await Company.updateMany(
      { $or: [{ password: null }, { password: '' }] },
      { $set: { password: hashedCompanyPw } }
    );
  }

  const extraJobs = [
    { jobid: 1, companyid: 1, categoryid: 1, subcategoryid: 1, skills: 'React.js, Node.js, MongoDB, JavaScript', educationqualification: 'B.Tech/MCA in Computer Science', benifits: 'Health insurance, Hybrid work, Learning budget', experience: '0-2', jobdeatails: 'Build and maintain scalable MERN stack applications for enterprise clients in Bengaluru.', jobtype: 'Full Stack Developer', minsalary: 500000, maxsalary: 900000, schedule: 'Full-time', worklocationcity: 'Bengaluru', supplementalpay: 'Performance bonus', contactperson: 'Priya Sharma', emailaddress: 'hr@techcorp.com', mobileno: '9876543210' },
    { jobid: 2, companyid: 1, categoryid: 1, subcategoryid: 1, skills: 'React.js, Next.js, TypeScript, CSS', educationqualification: 'B.Tech/MCA in Computer Science', benifits: 'Health insurance, Stock options', experience: '2-4', jobdeatails: 'Build responsive React.js and Next.js interfaces in collaboration with product designers.', jobtype: 'Frontend Developer', minsalary: 600000, maxsalary: 1100000, schedule: 'Full-time', worklocationcity: 'Bengaluru', supplementalpay: 'Annual bonus', contactperson: 'Priya Sharma', emailaddress: 'hr@techcorp.com', mobileno: '9876543210' },
    { jobid: 3, companyid: 6, categoryid: 1, subcategoryid: 1, skills: 'Node.js, Express, MongoDB, REST APIs', educationqualification: 'B.Tech in CS/IT', benifits: 'Health insurance, Remote flexibility', experience: '2-5', jobdeatails: 'Design backend APIs, database schemas, and authentication services for high-traffic products.', jobtype: 'Backend Developer', minsalary: 700000, maxsalary: 1300000, schedule: 'Full-time', worklocationcity: 'Hyderabad', supplementalpay: 'Performance bonus', contactperson: 'Sunita Rao', emailaddress: 'careers@innovatetech.com', mobileno: '9876543215' },
    { jobid: 4, companyid: 2, categoryid: 3, subcategoryid: 5, skills: 'Tally, GST, Accounting, Excel', educationqualification: 'B.Com/M.Com', benifits: 'Health insurance, PF', experience: '0-2', jobdeatails: 'Manage financial records, GST compliance, and corporate accounting in Mumbai.', jobtype: 'Accountant', minsalary: 350000, maxsalary: 550000, schedule: 'Full-time', worklocationcity: 'Mumbai', supplementalpay: 'Annual bonus', contactperson: 'Neha Gupta', emailaddress: 'careers@financehub.com', mobileno: '9876543211' },
    { jobid: 5, companyid: 3, categoryid: 5, subcategoryid: 7, skills: 'Figma, Adobe XD, Design Systems', educationqualification: 'B.Des/M.Des', benifits: 'Health insurance, Equipment allowance', experience: '1-3', jobdeatails: 'Design intuitive web and mobile product interfaces for enterprise clients in Delhi NCR.', jobtype: 'UI/UX Designer', minsalary: 500000, maxsalary: 850000, schedule: 'Full-time', worklocationcity: 'New Delhi', supplementalpay: 'Project bonus', contactperson: 'Anita Desai', emailaddress: 'jobs@creativedesign.com', mobileno: '9876543212' },
    { jobid: 6, companyid: 5, categoryid: 4, subcategoryid: 6, skills: 'Recruitment, Sourcing, Communication', educationqualification: 'MBA in HR', benifits: 'Health insurance, PF', experience: '0-2', jobdeatails: 'Lead technical and campus hiring across Pune and Bengaluru.', jobtype: 'HR Executive', minsalary: 350000, maxsalary: 600000, schedule: 'Full-time', worklocationcity: 'Pune', supplementalpay: 'Performance bonus', contactperson: 'Lakshmi Narayan', emailaddress: 'recruitment@hrconnect.com', mobileno: '9876543214' },
    { jobid: 7, companyid: 1, categoryid: 1, subcategoryid: 1, skills: 'MongoDB, Express.js, React.js, Node.js, TypeScript', educationqualification: 'B.Tech/BCA/MCA', benifits: 'Hybrid work, Medical cover, Upskilling', experience: '0-3', jobdeatails: 'Develop full-stack web and mobile features using the MERN stack in Noida.', jobtype: 'MERN Stack Developer', minsalary: 550000, maxsalary: 950000, schedule: 'Full-time', worklocationcity: 'Noida', supplementalpay: 'Performance bonus', contactperson: 'Priya Sharma', emailaddress: 'hr@techcorp.com', mobileno: '9876543210' },
    { jobid: 8, companyid: 6, categoryid: 1, subcategoryid: 2, skills: 'Python, SQL, Power BI, Data Analysis', educationqualification: 'B.Tech/B.Sc Statistics', benifits: 'Health insurance, Flexible hours', experience: '1-4', jobdeatails: 'Analyze product metrics, build dashboards, and partner with engineering teams in Gurugram.', jobtype: 'Data Analyst', minsalary: 600000, maxsalary: 1000000, schedule: 'Full-time', worklocationcity: 'Gurugram', supplementalpay: 'Annual bonus', contactperson: 'Sunita Rao', emailaddress: 'careers@innovatetech.com', mobileno: '9876543215' },
    { jobid: 9, companyid: 4, categoryid: 2, subcategoryid: 3, skills: 'SEO, Google Ads, Performance Marketing, Analytics', educationqualification: 'BBA/MBA Marketing', benifits: 'Health insurance, Campaign incentives', experience: '1-3', jobdeatails: 'Scale organic and paid acquisition funnels across India for B2B clients in Chennai.', jobtype: 'Digital Marketing Specialist', minsalary: 420000, maxsalary: 700000, schedule: 'Full-time', worklocationcity: 'Chennai', supplementalpay: 'Performance bonus', contactperson: 'Kavitha Raj', emailaddress: 'hiring@salespro.com', mobileno: '9876543213' },
    { jobid: 10, companyid: 4, categoryid: 2, subcategoryid: 4, skills: 'B2B Sales, CRM, Client Relations', educationqualification: 'Any Graduate / MBA', benifits: 'Travel allowance, Incentives', experience: '1-4', jobdeatails: 'Drive enterprise partnerships and revenue growth across West India from Mumbai.', jobtype: 'Sales Executive', minsalary: 450000, maxsalary: 800000, schedule: 'Full-time', worklocationcity: 'Mumbai', supplementalpay: 'Sales commission', contactperson: 'Kavitha Raj', emailaddress: 'hiring@salespro.com', mobileno: '9876543213' },
    { jobid: 11, companyid: 6, categoryid: 1, subcategoryid: 1, skills: 'Python, OpenAI, RAG, FastAPI, Vector Search', educationqualification: 'B.Tech/M.Tech CS', benifits: 'Research budget, Hybrid work', experience: '1-4', jobdeatails: 'Build LLM-powered assistants, RAG pipelines, and semantic search services in Noida.', jobtype: 'AI / LLM Engineer', minsalary: 800000, maxsalary: 1500000, schedule: 'Full-time', worklocationcity: 'Noida', supplementalpay: 'Stock options', contactperson: 'Sunita Rao', emailaddress: 'careers@innovatetech.com', mobileno: '9876543215' },
    { jobid: 12, companyid: 2, categoryid: 3, subcategoryid: 5, skills: 'Taxation, Auditing, Financial Modeling, Excel', educationqualification: 'CA Inter / M.Com', benifits: 'Health insurance, PF, Annual bonus', experience: '3-5', jobdeatails: 'Lead statutory audits, GST reconciliation, and corporate tax filings in Pune.', jobtype: 'Senior Accountant', minsalary: 600000, maxsalary: 950000, schedule: 'Full-time', worklocationcity: 'Pune', supplementalpay: 'Annual bonus', contactperson: 'Neha Gupta', emailaddress: 'careers@financehub.com', mobileno: '9876543211' },
  ];

  for (const job of extraJobs) {
    const exists = await CompanyJob.exists({ jobid: job.jobid });
    if (!exists) {
      await CompanyJob.create(job);
    }
  }
  await Counter.findByIdAndUpdate('jobid', { $max: { seq: 12 } }, { upsert: true });

  if ((await Admin.countDocuments()) === 0) {
    const adminEmail = process.env.INITIAL_ADMIN_EMAIL || 'admin@jobspider.com';
    const adminPassword = process.env.INITIAL_ADMIN_PASSWORD || 'admin12345678';
    const hashedPw = await bcrypt.hash(adminPassword, 12);
    const adminid = await getNextSequence('adminid');
    await Admin.create({
      adminid,
      adminname: 'Super Admin',
      emailid: adminEmail,
      mobileno: null,
      password: hashedPw,
    });
  }
}

async function initializeDatabase() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  }
  console.log('[database] MongoDB connected:', mongoose.connection.name);
  await seedIfEmpty();
  console.log('[database] MongoDB schema and seed initialization completed');
}

module.exports = {
  mongoose,
  initializeDatabase,
  getNextSequence,
  Admin,
  User,
  State,
  City,
  Category,
  SubCategory,
  Company,
  RequiredSkill,
  CompanyJob,
  JobApplication,
  SavedJob,
};
