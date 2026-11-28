// All portfolio content lives in this one file.
// Every statement here comes from Abhinand's resume and LinkedIn profile.
// Edit the text below to update the site; no other file needs to change.

export const profile = {
  name: 'Abhinand Krishna J',
  initials: 'AK',
  title: 'Entry-level AWS Cloud and DevOps Engineer',
  positioning:
    "I've built and configured highly available AWS architectures hands-on: VPCs, load balancing, Auto Scaling, and shared storage across multiple EC2 instances.",
  status: 'Open to work: entry-level cloud roles',
  location: 'Bangalore, India',
  email: 'abhienquiry033@gmail.com',
  phone: '+91-9656587998',
  phoneHref: 'tel:+919656587998',
  linkedin: 'https://www.linkedin.com/in/abhinandkrishna-j-559437219',
  github: 'https://github.com/abhi033333',
  resume: '/Abhinand_Krishna_J_Resume.pdf',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const heroTools = ['AWS', 'Linux', 'Docker', 'Kubernetes', 'Terraform', 'Ansible'];

export const about = {
  paragraphs: [
    "I'm a Computer Science Engineering graduate (B.E., 2021 to 2025) with hands-on training in Red Hat Linux, CCNA networking fundamentals, and Cloud Computing and DevOps.",
    'I spent six months as a Cloud Computing Intern at BDreamz Global Solutions, where I helped deploy and manage AWS infrastructure: configuring virtual machines, cloud storage, networking services, and security policies.',
    'My hands-on projects include a three-tier web application on AWS and a shared-storage web application on Amazon EFS. Through training and projects I also have hands-on exposure to Docker, Kubernetes, Terraform, Ansible, and Maven.',
  ],
  lookingFor: {
    text: "I'm looking for an entry-level role as an",
    roles: [
      'AWS Cloud Engineer',
      'Cloud Support Engineer',
      'Linux Administrator',
      'DevOps Engineer',
    ],
  },
};

export const experience = [
  {
    role: 'Cloud Computing Intern',
    company: 'BDreamz Global Solutions Pvt. Ltd.',
    location: 'Bengaluru',
    period: 'Feb 2026 to Jul 2026',
    duration: '6 months',
    highlights: [
      'Assisted in deploying and managing cloud infrastructure on AWS.',
      'Configured and maintained virtual machines, cloud storage, networking services, and security policies.',
      'Monitored cloud resources, performed system maintenance, and helped optimize cloud performance and cost.',
      'Supported Linux server administration, backup and disaster recovery processes, and cloud security best practices.',
      'Worked with the team to automate deployment processes, troubleshoot cloud-related issues, and maintain technical documentation.',
    ],
  },
];

export const projects = [
  {
    id: 'three-tier',
    title: 'AWS Three-Tier Web Application',
    summary:
      'A WordPress site hosted on a three-tier AWS architecture: a load-balanced application server in a private subnet, backed by an Amazon RDS MySQL database in dedicated DB subnets across multiple Availability Zones.',
    goal: 'Host a web application with availability and traffic distribution in mind, with controlled network access between each tier.',
    outcome:
      'A deployed three-tier architecture with load-balanced traffic, an Auto Scaling Group, and CloudWatch and SNS set up for monitoring and notifications.',
    contribution: [
      'Designed the VPC with public, private, and DB subnets, route tables, an Internet Gateway, and a NAT Gateway across multiple Availability Zones.',
      'Configured Security Groups to control traffic between the Application Load Balancer, the application server, and the RDS database.',
      'Deployed WordPress on an EC2 application server in a private subnet and configured Apache HTTPD, PHP, and the database connection.',
      'Created an Amazon RDS MySQL database with DB subnets and connected it to the WordPress application.',
      'Configured an IAM role with AmazonSSMManagedInstanceCore for secure EC2 instance management.',
      'Created an AMI of the application server, then configured a Target Group and an Application Load Balancer for availability and traffic distribution.',
      'Configured an Auto Scaling Group along with CloudWatch and SNS for monitoring and notifications.',
    ],
    tech: [
      'VPC',
      'EC2',
      'ALB',
      'Auto Scaling',
      'RDS (MySQL)',
      'IAM',
      'Security Groups',
      'NAT Gateway',
      'Internet Gateway',
      'CloudWatch',
      'SNS',
      'Apache HTTPD',
      'PHP',
      'WordPress',
    ],
  },
  {
    id: 'efs-shared-storage',
    title: 'AWS EFS Shared Storage',
    summary:
      'Two EC2 Linux web servers serving the same website from one shared Amazon EFS file system.',
    goal: 'Give multiple EC2 instances access to the same persistent storage instead of storage local to a single instance.',
    outcome:
      'Both web servers serve identical website content from shared storage, and the setup was implemented and verified as a high-availability shared-storage architecture.',
    contribution: [
      'Configured Amazon EFS shared storage across two Amazon EC2 Linux web servers.',
      'Deployed Apache HTTP Server on Amazon Linux 2023 and mounted EFS using NFS over TLS.',
      'Hosted the website content centrally on EFS so both instances serve the same files.',
      'Implemented and verified the architecture using EC2, EFS, VPC, and Security Groups.',
    ],
    tech: [
      'EC2',
      'EFS',
      'VPC',
      'Security Groups',
      'Apache HTTP Server',
      'Amazon Linux 2023',
      'NFS over TLS',
    ],
  },
  {
    id: 'cardiac-arrest-detection',
    title: 'Early Detection of Cardiac Arrest in Newborns',
    summary:
      'A data-driven project on the early prediction of cardiac arrest in newborns.',
    goal: null,
    outcome: null,
    contribution: [
      'Worked on data-driven approaches for early prediction of cardiac arrest.',
      'The project shaped how I think about monitoring and alerting thresholds, which carries over to CloudWatch and observability work.',
    ],
    tech: [],
  },
];

export const skillGroups = [
  {
    name: 'AWS',
    note: 'Hands-on through training, the internship, and my projects.',
    items: [
      'EC2',
      'VPC',
      'IAM',
      'S3',
      'ALB',
      'Auto Scaling',
      'CloudWatch',
      'Route 53',
      'EBS',
      'Security Groups',
      'RDS',
      'EFS',
      'SNS',
      'NAT Gateway',
      'Internet Gateway',
    ],
  },
  {
    name: 'DevOps tools',
    note: 'Hands-on exposure through training and projects.',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Maven', 'Git'],
  },
  {
    name: 'Linux',
    note: 'Red Hat Linux, user and admin basics.',
    items: [
      'File systems',
      'Permissions',
      'Users and groups',
      'Process management',
      'Package management',
    ],
  },
  {
    name: 'Networking',
    note: 'CCNA fundamentals.',
    items: [
      'OSI and TCP/IP models',
      'IP addressing',
      'Subnetting',
      'Routing',
      'Switching',
    ],
  },
  {
    name: 'Used in projects',
    note: null,
    items: [
      'Apache HTTP Server',
      'PHP',
      'WordPress',
      'MySQL on RDS',
      'Amazon Linux 2023',
      'NFS over TLS',
    ],
  },
  {
    name: 'Working style',
    note: null,
    items: [
      'Problem-solving',
      'Critical thinking',
      'Communication',
      'Teamwork',
      'Time management',
      'Adaptability',
      'Decision-making',
      'Attention to detail',
    ],
  },
];

export const education = {
  degree: {
    title: 'B.E. Computer Science Engineering',
    school: 'Dhanalakshmi Srinivasan College of Engineering',
    location: 'Coimbatore',
    period: '2021 to 2025',
    detail: 'CGPA: 7.2',
  },
  training: {
    title: 'Cloud & Infrastructure Training Program',
    topics: [
      'Linux (Red Hat OS): file systems, permissions, users and groups, process and package management',
      'CCNA networking: OSI and TCP/IP models, IP addressing, subnetting, routing and switching basics',
      'Cloud Computing and DevOps',
    ],
  },
  certification: {
    title: 'Cloud Computing and DevOps',
    issuer: 'Besant Technologies',
  },
};

export const contact = {
  intro:
    "I'm looking for an entry-level AWS Cloud Engineer, Cloud Support Engineer, Linux Administrator, or DevOps Engineer role. Email is the quickest way to reach me.",
};
