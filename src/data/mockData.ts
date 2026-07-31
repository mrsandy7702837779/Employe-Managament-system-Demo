import {
  Employee,
  AttendanceRecord,
  LeaveRequest,
  PayrollRecord,
  CompanyAsset,
  CompanyAnnouncement,
  CalendarEventItem,
  HRTemplate,
  ArchivedEmployee,
  SystemSettings
} from '../types';

// High quality professional Unsplash headshots
const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=250',
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'PMS-1001',
    name: 'Alexander Rivera',
    email: 'alexander.rivera@prontomoto.com',
    phone: '+1 (555) 234-5678',
    avatar: AVATARS[1],
    department: 'Engineering',
    designation: 'Senior Principal Engineer',
    status: 'Active',
    joiningDate: '2021-03-15',
    salary: 145000,
    manager: 'Rajesh Patel (VP Engineering)',
    location: 'Austin, TX',
    address: '402 Sunset Blvd, Ste 300, Austin, TX 78701',
    emergencyContact: { name: 'Elena Rivera', relation: 'Spouse', phone: '+1 (555) 987-6543' },
    skills: ['TypeScript', 'React', 'Node.js', 'System Architecture', 'AWS', 'Kubernetes'],
    projects: ['ProntoFleet Platform v2', 'Driver Realtime Dispatch Engine', 'Payment Gateway Integration'],
    documents: [
      { id: 'doc-1', name: 'Employment_Contract_Rivera.pdf', type: 'PDF', uploadDate: '2021-03-15', size: '1.2 MB' },
      { id: 'doc-2', name: 'Tax_Form_W4_2026.pdf', type: 'PDF', uploadDate: '2026-01-10', size: '450 KB' }
    ],
    birthDate: '1988-08-12',
    anniversaryDate: '2021-03-15',
    education: 'B.S. Computer Science - UT Austin',
    experienceYears: 10,
    certifications: ['AWS Certified Solutions Architect', 'CKA Kubernetes']
  },
  {
    id: 'PMS-1002',
    name: 'Sophia Chen',
    email: 'sophia.chen@prontomoto.com',
    phone: '+1 (555) 345-6789',
    avatar: AVATARS[0],
    department: 'Human Resources',
    designation: 'Head of People Operations',
    status: 'Active',
    joiningDate: '2020-06-01',
    salary: 130000,
    manager: 'Sarah Jenkins (CEO)',
    location: 'Chicago, IL',
    address: '742 Michigan Ave, Chicago, IL 60611',
    emergencyContact: { name: 'David Chen', relation: 'Brother', phone: '+1 (555) 876-5432' },
    skills: ['Talent Acquisition', 'HRIS', 'Employee Relations', 'Compensation & Benefits', 'Conflict Resolution'],
    projects: ['Global Hiring Expansion 2026', 'Employee Well-being Initiative', 'HR Automation Pipeline'],
    documents: [
      { id: 'doc-3', name: 'HR_Policy_Handbook.pdf', type: 'PDF', uploadDate: '2020-06-01', size: '2.5 MB' }
    ],
    birthDate: '1991-07-31', // Today celebration!
    anniversaryDate: '2020-06-01',
    education: 'M.S. Human Resource Management - Northwestern University',
    experienceYears: 9,
    certifications: ['SHRM-SCP', 'PHR Certified']
  },
  {
    id: 'PMS-1003',
    name: 'Marcus Vance',
    email: 'marcus.vance@prontomoto.com',
    phone: '+1 (555) 456-7890',
    avatar: AVATARS[3],
    department: 'Engineering',
    designation: 'Staff Frontend Architect',
    status: 'Active',
    joiningDate: '2022-01-10',
    salary: 138000,
    manager: 'Alexander Rivera',
    location: 'Remote - San Jose, CA',
    address: '1209 Tech Way, San Jose, CA 95110',
    emergencyContact: { name: 'Rachel Vance', relation: 'Spouse', phone: '+1 (555) 765-4321' },
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Web Performance', 'Micro-frontends'],
    projects: ['Design System 3.0', 'Customer Portal Redesign'],
    documents: [{ id: 'doc-4', name: 'NDA_Signed_Marcus.pdf', type: 'PDF', uploadDate: '2022-01-10', size: '890 KB' }],
    birthDate: '1992-11-04',
    anniversaryDate: '2022-01-10',
    education: 'B.S. Software Engineering - San Jose State',
    experienceYears: 8
  },
  {
    id: 'PMS-1004',
    name: 'Emily Watson',
    email: 'emily.watson@prontomoto.com',
    phone: '+1 (555) 567-8901',
    avatar: AVATARS[2],
    department: 'Marketing',
    designation: 'VP of Global Marketing',
    status: 'Active',
    joiningDate: '2019-11-01',
    salary: 155000,
    manager: 'Sarah Jenkins (CEO)',
    location: 'New York, NY',
    address: '88 Madison Ave, New York, NY 10016',
    emergencyContact: { name: 'James Watson', relation: 'Spouse', phone: '+1 (555) 654-3210' },
    skills: ['Brand Strategy', 'Product Marketing', 'SEO/SEM', 'Growth Hacking', 'Public Relations'],
    projects: ['ProntoMoto Brand Relaunch', 'Q3 Fleet Enterprise Campaign'],
    documents: [],
    birthDate: '1987-03-22',
    anniversaryDate: '2019-11-01',
    education: 'MBA - NYU Stern',
    experienceYears: 13
  },
  {
    id: 'PMS-1005',
    name: 'David Miller',
    email: 'david.miller@prontomoto.com',
    phone: '+1 (555) 678-9012',
    avatar: AVATARS[5],
    department: 'Finance',
    designation: 'Financial Controller',
    status: 'On Leave',
    joiningDate: '2021-08-01',
    salary: 125000,
    manager: 'Victoria Sterling (CFO)',
    location: 'Chicago, IL',
    address: '320 LaSalle St, Chicago, IL 60604',
    emergencyContact: { name: 'Karen Miller', relation: 'Mother', phone: '+1 (555) 543-2109' },
    skills: ['Financial Modeling', 'Payroll Management', 'Tax Compliance', 'Audit', 'QuickBooks'],
    projects: ['FY2026 Audit', 'Automated Payroll Engine'],
    documents: [],
    birthDate: '1989-09-15',
    anniversaryDate: '2021-08-01', // Work Anniversary!
    education: 'B.S. Accounting & Finance - DePaul University',
    experienceYears: 11,
    certifications: ['CPA']
  },
  {
    id: 'PMS-1006',
    name: 'Priya Sharma',
    email: 'priya.sharma@prontomoto.com',
    phone: '+1 (555) 789-0123',
    avatar: AVATARS[4],
    department: 'Customer Support',
    designation: 'Customer Support Lead',
    status: 'Active',
    joiningDate: '2022-05-20',
    salary: 85000,
    manager: 'Robert Garcia (Ops Director)',
    location: 'Austin, TX',
    address: '1504 Congress Ave, Austin, TX 78701',
    emergencyContact: { name: 'Amit Sharma', relation: 'Father', phone: '+1 (555) 432-1098' },
    skills: ['Zendesk', 'Customer Success', 'Escalation Handling', 'SLA Management', 'Team Leadership'],
    projects: ['24/7 Hotline Support Transition', 'CSAT Improvement Program'],
    documents: [],
    birthDate: '1994-02-18',
    anniversaryDate: '2022-05-20',
    education: 'B.A. Communications - UT Austin',
    experienceYears: 6
  },
  {
    id: 'PMS-1007',
    name: 'Robert Garcia',
    email: 'robert.garcia@prontomoto.com',
    phone: '+1 (555) 890-1234',
    avatar: AVATARS[7],
    department: 'Operations',
    designation: 'Director of Fleet Operations',
    status: 'Active',
    joiningDate: '2020-02-15',
    salary: 140000,
    manager: 'Sarah Jenkins (CEO)',
    location: 'Dallas, TX',
    address: '2200 Ross Ave, Dallas, TX 75201',
    emergencyContact: { name: 'Maria Garcia', relation: 'Spouse', phone: '+1 (555) 321-0987' },
    skills: ['Supply Chain', 'Logistics Optimization', 'Fleet Tracking', 'Vendor Relations'],
    projects: ['EV Fleet Transition Phase 1', 'Nationwide Hub Network'],
    documents: [],
    birthDate: '1985-05-30',
    anniversaryDate: '2020-02-15',
    education: 'B.S. Logistics & Supply Chain - Texas A&M',
    experienceYears: 14
  },
  {
    id: 'PMS-1008',
    name: 'Jessica Taylor',
    email: 'jessica.taylor@prontomoto.com',
    phone: '+1 (555) 901-2345',
    avatar: AVATARS[6],
    department: 'Sales',
    designation: 'Enterprise Account Executive',
    status: 'Active',
    joiningDate: '2023-03-01',
    salary: 110000,
    manager: 'Michael Brown (VP Sales)',
    location: 'Atlanta, GA',
    address: '500 Peachtree St, Atlanta, GA 30308',
    emergencyContact: { name: 'Thomas Taylor', relation: 'Spouse', phone: '+1 (555) 210-9876' },
    skills: ['B2B Sales', 'Salesforce CRM', 'Contract Negotiation', 'Enterprise Account Management'],
    projects: ['Fortune 500 Fleet Contract Win', 'Midwest Regional Push'],
    documents: [],
    birthDate: '1993-10-12',
    anniversaryDate: '2023-03-01',
    education: 'B.A. Business Administration - Emory University',
    experienceYears: 7
  },
  {
    id: 'PMS-1009',
    name: 'Michael Brown',
    email: 'michael.brown@prontomoto.com',
    phone: '+1 (555) 012-3456',
    avatar: AVATARS[9],
    department: 'Sales',
    designation: 'VP of Global Sales',
    status: 'Active',
    joiningDate: '2019-04-10',
    salary: 160000,
    manager: 'Sarah Jenkins (CEO)',
    location: 'Chicago, IL',
    address: '100 N Riverside, Chicago, IL 60606',
    emergencyContact: { name: 'Laura Brown', relation: 'Spouse', phone: '+1 (555) 109-8765' },
    skills: ['Sales Leadership', 'Pipeline Management', 'Strategic Partnerships', 'Revenue Growth'],
    projects: ['Enterprise Revenue Expansion', 'Sales Enablement Academy'],
    documents: [],
    birthDate: '1983-01-25',
    anniversaryDate: '2019-04-10',
    education: 'B.S. Marketing - Indiana University',
    experienceYears: 16
  },
  {
    id: 'PMS-1010',
    name: 'Hannah Abbott',
    email: 'hannah.abbott@prontomoto.com',
    phone: '+1 (555) 123-9876',
    avatar: AVATARS[8],
    department: 'Engineering',
    designation: 'DevOps & Cloud Lead',
    status: 'Active',
    joiningDate: '2021-09-01',
    salary: 132000,
    manager: 'Alexander Rivera',
    location: 'Denver, CO',
    address: '1700 Lincoln St, Denver, CO 80203',
    emergencyContact: { name: 'Chris Abbott', relation: 'Spouse', phone: '+1 (555) 999-1122' },
    skills: ['Terraform', 'AWS', 'Docker', 'CI/CD Pipelines', 'Prometheus', 'Grafana'],
    projects: ['Zero Downtime Migration', 'SOC2 Compliance Infrastructure'],
    documents: [],
    birthDate: '1990-12-08',
    anniversaryDate: '2021-09-01',
    education: 'B.S. Computer Information Systems - CU Boulder',
    experienceYears: 9
  },
  {
    id: 'PMS-1011',
    name: 'Benjamin Hayes',
    email: 'benjamin.hayes@prontomoto.com',
    phone: '+1 (555) 234-8765',
    avatar: AVATARS[11],
    department: 'Engineering',
    designation: 'Backend Staff Engineer',
    status: 'Active',
    joiningDate: '2022-04-15',
    salary: 135000,
    manager: 'Alexander Rivera',
    location: 'Austin, TX',
    address: '600 Congress Ave, Austin, TX 78701',
    emergencyContact: { name: 'Sarah Hayes', relation: 'Sister', phone: '+1 (555) 888-2233' },
    skills: ['Go', 'PostgreSQL', 'Redis', 'gRPC', 'Microservices Architecture'],
    projects: ['High-throughput Geo-Index Server', 'Driver Matching Engine'],
    documents: [],
    birthDate: '1991-04-03',
    anniversaryDate: '2022-04-15',
    education: 'M.S. Computer Science - Rice University',
    experienceYears: 8
  },
  {
    id: 'PMS-1012',
    name: 'Olivia Martinez',
    email: 'olivia.martinez@prontomoto.com',
    phone: '+1 (555) 345-7654',
    avatar: AVATARS[10],
    department: 'Marketing',
    designation: 'Lead UI/UX Designer',
    status: 'Active',
    joiningDate: '2022-08-01',
    salary: 118000,
    manager: 'Emily Watson',
    location: 'Seattle, WA',
    address: '1201 3rd Ave, Seattle, WA 98101',
    emergencyContact: { name: 'Carlos Martinez', relation: 'Father', phone: '+1 (555) 777-3344' },
    skills: ['Figma', 'UI Design', 'Design Systems', 'User Research', 'Prototyping', 'Accessibility'],
    projects: ['ProntoMoto Mobile App Redesign', 'Admin Portal Design System'],
    documents: [],
    birthDate: '1993-06-14',
    anniversaryDate: '2022-08-01',
    education: 'B.F.A. Interaction Design - Washington State',
    experienceYears: 7
  },
  {
    id: 'PMS-1013',
    name: 'Daniel Kim',
    email: 'daniel.kim@prontomoto.com',
    phone: '+1 (555) 456-6543',
    avatar: AVATARS[13],
    department: 'Engineering',
    designation: 'Full Stack Engineer',
    status: 'Probation',
    joiningDate: '2026-05-01',
    salary: 98000,
    manager: 'Alexander Rivera',
    location: 'San Francisco, CA',
    address: '500 Howard St, San Francisco, CA 94105',
    emergencyContact: { name: 'Grace Kim', relation: 'Mother', phone: '+1 (555) 666-4455' },
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    projects: ['Employee Dashboard Portal', 'Customer Notification Service'],
    documents: [],
    birthDate: '1996-09-20',
    anniversaryDate: '2026-05-01',
    education: 'B.S. CS - UC Berkeley',
    experienceYears: 4
  },
  {
    id: 'PMS-1014',
    name: 'Chloe Bennett',
    email: 'chloe.bennett@prontomoto.com',
    phone: '+1 (555) 567-5432',
    avatar: AVATARS[12],
    department: 'Human Resources',
    designation: 'Talent Acquisition Specialist',
    status: 'Active',
    joiningDate: '2023-02-10',
    salary: 82000,
    manager: 'Sophia Chen',
    location: 'Chicago, IL',
    address: '150 N Riverside, Chicago, IL 60606',
    emergencyContact: { name: 'Mark Bennett', relation: 'Brother', phone: '+1 (555) 555-6677' },
    skills: ['Technical Sourcing', 'LinkedIn Recruiter', 'Interview Coordination', 'Employer Branding'],
    projects: ['2026 Tech Hiring Pipeline', 'University Campus Recruitment'],
    documents: [],
    birthDate: '1995-11-19',
    anniversaryDate: '2023-02-10',
    education: 'B.A. Psychology - UIUC',
    experienceYears: 5
  },
  {
    id: 'PMS-1015',
    name: 'Lucas Wright',
    email: 'lucas.wright@prontomoto.com',
    phone: '+1 (555) 678-4321',
    avatar: AVATARS[15],
    department: 'Operations',
    designation: 'Fleet Logistics Manager',
    status: 'Active',
    joiningDate: '2021-11-15',
    salary: 95000,
    manager: 'Robert Garcia',
    location: 'Houston, TX',
    address: '1000 Main St, Houston, TX 77002',
    emergencyContact: { name: 'Megan Wright', relation: 'Spouse', phone: '+1 (555) 444-7788' },
    skills: ['Fleet Scheduling', 'Route Optimization', 'Telematics', 'Safety Compliance'],
    projects: ['Texas Dispatch Optimization', 'Safety Training Protocol'],
    documents: [],
    birthDate: '1990-03-09',
    anniversaryDate: '2021-11-15',
    education: 'B.S. Operations Management - UH',
    experienceYears: 8
  },
  {
    id: 'PMS-1016',
    name: 'Victoria Sterling',
    email: 'victoria.sterling@prontomoto.com',
    phone: '+1 (555) 789-3210',
    avatar: AVATARS[14],
    department: 'Finance',
    designation: 'Chief Financial Officer',
    status: 'Active',
    joiningDate: '2019-01-05',
    salary: 210000,
    manager: 'Sarah Jenkins (CEO)',
    location: 'New York, NY',
    address: '200 Park Ave, New York, NY 10166',
    emergencyContact: { name: 'Edward Sterling', relation: 'Spouse', phone: '+1 (555) 333-8899' },
    skills: ['Corporate Finance', 'Investor Relations', 'M&A', 'Financial Strategy', 'Capital Allocation'],
    projects: ['Series C Funding Round', 'Global Treasury Optimization'],
    documents: [],
    birthDate: '1980-05-12',
    anniversaryDate: '2019-01-05',
    education: 'MBA - Harvard Business School',
    experienceYears: 20,
    certifications: ['CFA', 'CPA']
  },
  {
    id: 'PMS-1017',
    name: 'Gabriel Morales',
    email: 'gabriel.morales@prontomoto.com',
    phone: '+1 (555) 890-2109',
    avatar: AVATARS[1],
    department: 'Engineering',
    designation: 'Mobile Lead Engineer (iOS/Android)',
    status: 'Active',
    joiningDate: '2022-10-01',
    salary: 128000,
    manager: 'Alexander Rivera',
    location: 'Miami, FL',
    address: '801 Brickell Ave, Miami, FL 33131',
    emergencyContact: { name: 'Sofia Morales', relation: 'Spouse', phone: '+1 (555) 222-9900' },
    skills: ['React Native', 'Swift', 'Kotlin', 'Mobile Security', 'Bluetooth Hardware Integration'],
    projects: ['Driver Mobile App v4.0', 'Customer Instant Booking App'],
    documents: [],
    birthDate: '1992-02-28',
    anniversaryDate: '2022-10-01',
    education: 'B.S. Software Engineering - FIU',
    experienceYears: 8
  },
  {
    id: 'PMS-1018',
    name: 'Samantha Reed',
    email: 'samantha.reed@prontomoto.com',
    phone: '+1 (555) 901-1098',
    avatar: AVATARS[0],
    department: 'Customer Support',
    designation: 'Customer Experience Specialist',
    status: 'Active',
    joiningDate: '2023-07-15',
    salary: 62000,
    manager: 'Priya Sharma',
    location: 'Austin, TX',
    address: '301 W 2nd St, Austin, TX 78701',
    emergencyContact: { name: 'George Reed', relation: 'Father', phone: '+1 (555) 111-0011' },
    skills: ['Customer Support', 'CRM', 'Active Listening', 'Ticket Resolution'],
    projects: ['VIP Driver Escalations desk'],
    documents: [],
    birthDate: '1997-08-05',
    anniversaryDate: '2023-07-15',
    education: 'B.A. English - UT Austin',
    experienceYears: 3
  },
  {
    id: 'PMS-1019',
    name: 'Jonathan Myers',
    email: 'jonathan.myers@prontomoto.com',
    phone: '+1 (555) 012-0987',
    avatar: AVATARS[3],
    department: 'Sales',
    designation: 'Senior Account Executive',
    status: 'Active',
    joiningDate: '2021-05-10',
    salary: 105000,
    manager: 'Michael Brown',
    location: 'Chicago, IL',
    address: '233 S Wacker Dr, Chicago, IL 60606',
    emergencyContact: { name: 'Amanda Myers', relation: 'Spouse', phone: '+1 (555) 998-8776' },
    skills: ['Sales Prospecting', 'B2B Negotiation', 'Salesforce', 'Key Account Growth'],
    projects: ['Logistics Corporate Accounts'],
    documents: [],
    birthDate: '1989-10-18',
    anniversaryDate: '2021-05-10',
    education: 'B.S. Economics - Northwestern',
    experienceYears: 9
  },
  {
    id: 'PMS-1020',
    name: 'Aaliyah Jackson',
    email: 'aaliyah.jackson@prontomoto.com',
    phone: '+1 (555) 123-8765',
    avatar: AVATARS[2],
    department: 'Marketing',
    designation: 'Senior Content Strategist',
    status: 'Active',
    joiningDate: '2023-01-15',
    salary: 92000,
    manager: 'Emily Watson',
    location: 'Los Angeles, CA',
    address: '1000 Wilshire Blvd, Los Angeles, CA 90017',
    emergencyContact: { name: 'Marcus Jackson', relation: 'Brother', phone: '+1 (555) 887-7665' },
    skills: ['Content Marketing', 'Copywriting', 'Social Media Campaigning', 'Brand Tone of Voice'],
    projects: ['ProntoMoto Mobility Blog', 'Press Release Series'],
    documents: [],
    birthDate: '1994-06-25',
    anniversaryDate: '2023-01-15',
    education: 'B.A. Journalism - USC',
    experienceYears: 6
  },
  // Generate remaining 20 employees to complete 40 realistic employees!
  ...Array.from({ length: 20 }, (_, idx) => {
    const idNum = 1021 + idx;
    const names = [
      'Christopher Evans', 'Isabella Gomez', 'Zachary Taylor', 'Natalie Foster',
      'Ethan Brooks', 'Mia Robinson', 'Dylan Howard', 'Charlotte Hayes',
      'Nathaniel King', 'Amelia Ross', 'Owen Mercer', 'Harper Collins',
      'Caleb Diaz', 'Evelyn Murphy', 'Julian Vance', 'Abigail Perry',
      'Andrew Coleman', 'Sofia Hughes', 'Logan Patterson', 'Grace Alexander'
    ];
    const name = names[idx];
    const depts: Employee['department'][] = ['Engineering', 'Finance', 'Sales', 'Customer Support', 'Operations', 'Marketing' as any, 'Human Resources'];
    const dept = depts[idx % depts.length];
    const designations = [
      'QA Lead Engineer', 'Financial Analyst', 'Sales Manager', 'Support Specialist',
      'Operations Analyst', 'Product Marketing Manager', 'HR Generalist', 'Data Engineer',
      'Security Analyst', 'Full Stack Developer'
    ];
    const designation = designations[idx % designations.length];
    const statuses: Employee['status'][] = idx === 3 ? ['On Leave'] : idx === 7 ? ['Remote'] : idx === 12 ? ['Probation'] : ['Active'];
    const avatar = AVATARS[idx % AVATARS.length];
    const emailName = name.toLowerCase().replace(' ', '.');

    return {
      id: `PMS-${idNum}`,
      name,
      email: `${emailName}@prontomoto.com`,
      phone: `+1 (555) ${100 + idx * 12}-${2000 + idx * 34}`,
      avatar,
      department: dept,
      designation,
      status: statuses[0],
      joiningDate: `202${(idx % 5) + 1}-0${(idx % 9) + 1}-15`,
      salary: 75000 + (idx * 2500),
      manager: idx % 2 === 0 ? 'Alexander Rivera' : 'Sophia Chen',
      location: idx % 3 === 0 ? 'Austin, TX' : idx % 3 === 1 ? 'Chicago, IL' : 'New York, NY',
      address: `${100 + idx * 10} Business Pkwy, Suite ${idx + 1}, Austin, TX`,
      emergencyContact: { name: `Contact for ${name.split(' ')[0]}`, relation: 'Family', phone: `+1 (555) 900-${1000 + idx}` },
      skills: ['Teamwork', 'Agile Methodologies', 'Problem Solving', 'Data Analysis', 'Project Management'],
      projects: [`Project Alpha-${idx + 1}`, `Efficiency Sprint ${2026}`],
      documents: [],
      birthDate: `199${idx % 9}-0${(idx % 9) + 1}-${10 + (idx % 18)}`,
      anniversaryDate: `202${(idx % 5) + 1}-0${(idx % 9) + 1}-15`,
      education: 'B.S. Business & Information Systems',
      experienceYears: 3 + (idx % 8)
    };
  })
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = INITIAL_EMPLOYEES.map((emp, index) => {
  const isAbsent = index === 5 || index === 22;
  const isOnLeave = emp.status === 'On Leave';
  const isLate = index % 7 === 2;

  let checkIn = '08:55 AM';
  let checkOut = '05:30 PM';
  let status: AttendanceRecord['status'] = 'Present';
  let hours = 8.5;

  if (isAbsent) {
    checkIn = '-';
    checkOut = '-';
    status = 'Absent';
    hours = 0;
  } else if (isOnLeave) {
    checkIn = '-';
    checkOut = '-';
    status = 'On Leave';
    hours = 0;
  } else if (isLate) {
    checkIn = '09:42 AM';
    checkOut = '06:15 PM';
    status = 'Late';
    hours = 8.5;
  }

  return {
    id: `att-${emp.id}`,
    employeeId: emp.id,
    employeeName: emp.name,
    employeeAvatar: emp.avatar,
    department: emp.department,
    date: '2026-07-31',
    checkIn,
    checkOut,
    workingHours: hours,
    status
  };
});

export const INITIAL_LEAVES: LeaveRequest[] = [
  {
    id: 'LV-101',
    employeeId: 'PMS-1005',
    employeeName: 'David Miller',
    employeeAvatar: AVATARS[5],
    department: 'Finance',
    leaveType: 'Annual Leave',
    startDate: '2026-07-28',
    endDate: '2026-08-04',
    daysCount: 7,
    reason: 'Family summer vacation in Colorado.',
    status: 'Approved',
    appliedDate: '2026-07-15'
  },
  {
    id: 'LV-102',
    employeeId: 'PMS-1013',
    employeeName: 'Daniel Kim',
    employeeAvatar: AVATARS[13],
    department: 'Engineering',
    leaveType: 'Casual Leave',
    startDate: '2026-08-02',
    endDate: '2026-08-03',
    daysCount: 2,
    reason: 'Personal medical checkup and relocation assistance.',
    status: 'Pending',
    appliedDate: '2026-07-30'
  },
  {
    id: 'LV-103',
    employeeId: 'PMS-1018',
    employeeName: 'Samantha Reed',
    employeeAvatar: AVATARS[0],
    department: 'Customer Support',
    leaveType: 'Sick Leave',
    startDate: '2026-08-01',
    endDate: '2026-08-01',
    daysCount: 1,
    reason: 'Dental appointment and recovery.',
    status: 'Pending',
    appliedDate: '2026-07-30'
  },
  {
    id: 'LV-104',
    employeeId: 'PMS-1008',
    employeeName: 'Jessica Taylor',
    employeeAvatar: AVATARS[6],
    department: 'Sales',
    leaveType: 'Casual Leave',
    startDate: '2026-08-10',
    endDate: '2026-08-12',
    daysCount: 3,
    reason: 'Attending cousin wedding out of state.',
    status: 'Pending',
    appliedDate: '2026-07-29'
  },
  {
    id: 'LV-105',
    employeeId: 'PMS-1010',
    employeeName: 'Hannah Abbott',
    employeeAvatar: AVATARS[8],
    department: 'Engineering',
    leaveType: 'Casual Leave',
    startDate: '2026-07-10',
    endDate: '2026-07-11',
    daysCount: 2,
    reason: 'Attending DevOps Summit conference.',
    status: 'Approved',
    appliedDate: '2026-07-01'
  },
  {
    id: 'LV-106',
    employeeId: 'PMS-1021',
    employeeName: 'Christopher Evans',
    employeeAvatar: AVATARS[1],
    department: 'Engineering',
    leaveType: 'Unpaid Leave',
    startDate: '2026-06-15',
    endDate: '2026-06-20',
    daysCount: 6,
    reason: 'Personal matters requiring travel.',
    status: 'Rejected',
    appliedDate: '2026-06-01'
  }
];

export const INITIAL_PAYROLL: PayrollRecord[] = INITIAL_EMPLOYEES.slice(0, 15).map((emp) => {
  const basic = Math.round(emp.salary / 12);
  const allowances = Math.round(basic * 0.15);
  const deductions = Math.round(basic * 0.10);
  const net = basic + allowances - deductions;

  return {
    id: `PAY-${emp.id}-2026-07`,
    employeeId: emp.id,
    employeeName: emp.name,
    employeeAvatar: emp.avatar,
    department: emp.department,
    designation: emp.designation,
    month: 'July 2026',
    basicSalary: basic,
    allowances,
    deductions,
    netSalary: net,
    status: 'Paid',
    paymentDate: '2026-07-28'
  };
});

export const INITIAL_ASSETS: CompanyAsset[] = [
  {
    id: 'AST-101',
    name: 'MacBook Pro 16" M3 Max (32GB, 1TB)',
    category: 'Laptop',
    serialNumber: 'C02G4591Q05D',
    assignedToId: 'PMS-1001',
    assignedToName: 'Alexander Rivera',
    assignedToAvatar: AVATARS[1],
    status: 'Assigned',
    issueDate: '2024-01-15',
    condition: 'Excellent'
  },
  {
    id: 'AST-102',
    name: 'Dell UltraSharp 32" 4K USB-C Monitor',
    category: 'Monitor',
    serialNumber: 'CN-08R21X-74261',
    assignedToId: 'PMS-1001',
    assignedToName: 'Alexander Rivera',
    assignedToAvatar: AVATARS[1],
    status: 'Assigned',
    issueDate: '2024-01-15',
    condition: 'Excellent'
  },
  {
    id: 'AST-103',
    name: 'Keychron Q1 Pro Wireless Mechanical Keyboard',
    category: 'Keyboard',
    serialNumber: 'KC-Q1P-88910',
    assignedToId: 'PMS-1001',
    assignedToName: 'Alexander Rivera',
    assignedToAvatar: AVATARS[1],
    status: 'Assigned',
    issueDate: '2024-01-15',
    condition: 'Excellent'
  },
  {
    id: 'AST-104',
    name: 'Logitech MX Master 3S Wireless Mouse',
    category: 'Mouse',
    serialNumber: 'LZ-MX3S-10492',
    assignedToId: 'PMS-1001',
    assignedToName: 'Alexander Rivera',
    assignedToAvatar: AVATARS[1],
    status: 'Assigned',
    issueDate: '2024-01-15',
    condition: 'Excellent'
  },
  {
    id: 'AST-105',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    category: 'Laptop',
    serialNumber: 'PF-49102X-99',
    assignedToId: 'PMS-1002',
    assignedToName: 'Sophia Chen',
    assignedToAvatar: AVATARS[0],
    status: 'Assigned',
    issueDate: '2023-06-01',
    condition: 'Excellent'
  },
  {
    id: 'AST-106',
    name: 'iPhone 15 Pro 256GB - Corporate Device',
    category: 'Phone',
    serialNumber: 'F2L92015X281',
    assignedToId: 'PMS-1004',
    assignedToName: 'Emily Watson',
    assignedToAvatar: AVATARS[2],
    status: 'Assigned',
    issueDate: '2023-11-05',
    condition: 'New'
  },
  {
    id: 'AST-107',
    name: 'Apple MacBook Air 15" M2 (16GB)',
    category: 'Laptop',
    serialNumber: 'C02FL0029381',
    status: 'Available',
    condition: 'New'
  },
  {
    id: 'AST-108',
    name: 'Dell UltraSharp 27" 4K USB-C Monitor',
    category: 'Monitor',
    serialNumber: 'CN-09827X-1120',
    status: 'In Repair',
    condition: 'Fair'
  }
];

export const INITIAL_ANNOUNCEMENTS: CompanyAnnouncement[] = [
  {
    id: 'ANC-01',
    title: '🎉 Annual ProntoMoto Company Offsite & Strategy Summit 2026',
    content: 'We are thrilled to announce our upcoming annual offsite retreat scheduled for September 18-21 in Lake Tahoe! Flight bookings and hotel details will be handled by HR. Stay tuned for registration details.',
    category: 'Important',
    author: 'Sophia Chen (Head of People)',
    date: '2026-07-28',
    pinned: true,
    targetAudience: 'All Employees'
  },
  {
    id: 'ANC-02',
    title: '📘 Updated Flexible Remote Work Policy & Ergonomic Allowance',
    content: 'Starting August 1st, all team members are eligible for an upgraded $500 annual home office equipment stipend. Check the HR Portal templates for claiming guidelines.',
    category: 'Policy',
    author: 'Human Resources Team',
    date: '2026-07-25',
    pinned: true,
    targetAudience: 'All Staff'
  },
  {
    id: 'ANC-03',
    title: '🏆 Q2 Top Customer Support Star Recognition',
    content: 'Huge congratulations to Priya Sharma and her team for achieving a record-breaking 98.6% CSAT score in Q2! Your dedication to driver safety and customer delight inspires us all.',
    category: 'General',
    author: 'Sarah Jenkins (CEO)',
    date: '2026-07-20',
    pinned: false,
    targetAudience: 'Customer Support'
  },
  {
    id: 'ANC-04',
    title: '🔒 Annual Security Awareness Training Deadline',
    content: 'A quick reminder that all employees must complete the 2026 Cybersecurity Compliance module on the learning portal before August 15th.',
    category: 'HR',
    author: 'Hannah Abbott (DevOps)',
    date: '2026-07-15',
    pinned: false,
    targetAudience: 'All Employees'
  }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEventItem[] = [
  { id: 'evt-1', title: '🎂 Birthday: Sophia Chen', date: '2026-07-31', type: 'Birthday', employeeName: 'Sophia Chen' },
  { id: 'evt-2', title: '🎖️ Work Anniversary: David Miller (5 Yrs)', date: '2026-08-01', type: 'Anniversary', employeeName: 'David Miller' },
  { id: 'evt-3', title: '🌴 Leave: David Miller (Colorado)', date: '2026-07-28', type: 'Leave', employeeName: 'David Miller' },
  { id: 'evt-4', title: '🚀 Q3 All-Hands Townhall', date: '2026-08-05', type: 'Event', description: 'Company-wide townhall with Q2 results & Q3 goals.' },
  { id: 'evt-5', title: '🎉 Labor Day Holiday', date: '2026-09-07', type: 'Holiday', description: 'Official company paid holiday.' },
  { id: 'evt-6', title: '🎂 Birthday: Samantha Reed', date: '2026-08-05', type: 'Birthday', employeeName: 'Samantha Reed' }
];

export const INITIAL_TEMPLATES: HRTemplate[] = [
  {
    id: 'TPL-01',
    title: 'Standard Employment Offer Letter Template',
    category: 'Recruitment',
    description: 'Official offer letter template for full-time employee positions at ProntoMoto Services.',
    lastUpdated: '2026-06-10',
    fileSize: '142 KB',
    content: `PRONTOMOTO SERVICES LLC\nOFFER OF EMPLOYMENT\n\nDear [Candidate Name],\n\nWe are pleased to offer you the full-time position of [Position Title] at ProntoMoto Services. Your starting salary will be $[Salary] per annum, subject to standard withholdings...\n\nSincerely,\nHR Operations`
  },
  {
    id: 'TPL-02',
    title: 'Employee Leave Policy & Guidelines 2026',
    category: 'Policies',
    description: 'Comprehensive policy outlining casual, sick, annual, and parental leave entitlements.',
    lastUpdated: '2026-01-05',
    fileSize: '320 KB',
    content: `PRONTOMOTO LEAVE POLICY 2026\n\n1. Casual Leave: 12 Days per calendar year.\n2. Sick Leave: 10 Days per year.\n3. Annual Paid Leave: 15 Days after probation.\n4. Approval Workflow: All leaves exceeding 2 consecutive days require Manager sign-off.`
  },
  {
    id: 'TPL-03',
    title: 'Code of Conduct & Ethics Manual',
    category: 'Compliance',
    description: 'Mandatory ethical guidelines, non-discrimination rules, and professional standards.',
    lastUpdated: '2025-11-20',
    fileSize: '512 KB',
    content: `PRONTOMOTO CODE OF CONDUCT\n\nProntoMoto Services is committed to maintaining an inclusive, respectful, and transparent workplace culture. Bullying, harassment, or conflicts of interest will not be tolerated...`
  },
  {
    id: 'TPL-04',
    title: 'Corporate Travel & Expense Reimbursement Policy',
    category: 'Finance',
    description: 'Rules for booking business travel, per-diem allowances, and submitting expense receipts.',
    lastUpdated: '2026-03-12',
    fileSize: '210 KB',
    content: `TRAVEL & EXPENSE POLICY\n\n- Airfare: Economy class for flights under 6 hours.\n- Hotel: Maximum $250/night for tier-1 cities.\n- Per-Diem: $75/day for meals and incidentals.`
  }
];

export const INITIAL_ARCHIVED: ArchivedEmployee[] = [
  {
    id: 'PMS-0982',
    name: 'Derrick Rose',
    email: 'derrick.rose@ex-prontomoto.com',
    phone: '+1 (555) 111-2233',
    avatar: AVATARS[9],
    department: 'Sales',
    designation: 'Account Manager',
    status: 'Archived',
    joiningDate: '2020-02-01',
    salary: 95000,
    manager: 'Michael Brown',
    location: 'Chicago, IL',
    address: '12 West Ohio St, Chicago, IL',
    emergencyContact: { name: 'Sarah Rose', relation: 'Spouse', phone: '+1 (555) 999-0000' },
    skills: ['Sales', 'Negotiation'],
    projects: [],
    documents: [],
    birthDate: '1988-10-04',
    anniversaryDate: '2020-02-01',
    archivedDate: '2025-12-15',
    reasonForExit: 'Resigned to pursue startup opportunity',
    exitClearanceStatus: 'Completed'
  },
  {
    id: 'PMS-0975',
    name: 'Clara Oswald',
    email: 'clara.oswald@ex-prontomoto.com',
    phone: '+1 (555) 444-5566',
    avatar: AVATARS[4],
    department: 'Engineering',
    designation: 'Frontend Engineer',
    status: 'Archived',
    joiningDate: '2021-04-10',
    salary: 105000,
    manager: 'Alexander Rivera',
    location: 'Austin, TX',
    address: '701 Brazos St, Austin, TX',
    emergencyContact: { name: 'John Oswald', relation: 'Father', phone: '+1 (555) 888-1111' },
    skills: ['Vue.js', 'JavaScript'],
    projects: [],
    documents: [],
    birthDate: '1992-11-23',
    anniversaryDate: '2021-04-10',
    archivedDate: '2025-08-30',
    reasonForExit: 'Relocated internationally',
    exitClearanceStatus: 'Completed'
  }
];

export const INITIAL_SETTINGS: SystemSettings = {
  companyName: 'ProntoMoto Services',
  companyLogoText: 'ProntoMoto',
  theme: 'light',
  emailNotifications: true,
  slackIntegrations: true,
  autoApproveLeaves: false,
  workingHoursStart: '09:00 AM',
  workingHoursEnd: '06:00 PM'
};
