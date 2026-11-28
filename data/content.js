// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: "Abhinand Krishna J",
  title: "Entry-Level DevOps / Cloud Engineer",
  headline:
    "Computer Science Engineering graduate (2025) with completed Cloud Computing and DevOps training, internship exposure to AWS infrastructure and Linux administration, and hands-on project work across AWS architecture, shared storage and CI/CD deployment.",
  location: "Kerala, India",
  email: "abhienquiry033@gmail.com",
  phone: "+91 96565 87998",
  phoneHref: "+919656587998",
  linkedin: "https://www.linkedin.com/in/abhinand-krishna-j-559437219",
  github: "https://github.com/abhi033333",
  resume: "/Abhinand_Krishna_J_Resume.pdf",
  roles: ["Entry-Level DevOps Engineer", "Cloud Infrastructure Engineer"],
  about: [
    "Computer Science Engineering graduate (2025) with completed Cloud Computing and DevOps training and internship exposure to AWS cloud infrastructure, Linux administration, and resource monitoring.",
    "Practical project work includes an AWS three-tier WordPress application, Amazon EFS shared storage across two Linux web servers, and a Jenkins CI/CD pipeline that builds a Java web application with Maven and deploys the WAR file to Apache Tomcat."
  ],
};

export const architecture = [
  { label: "Internet Gateway", note: "Entry point to the VPC" },
  { label: "Application Load Balancer", note: "Public subnets · target group" },
  { label: "EC2 application server", note: "Private application subnets · Auto Scaling" },
  { label: "Amazon RDS MySQL", note: "Private database subnets" },
];

export const projects = [
  {
    name: "AWS Three-Tier Web Application (WordPress)",
    summary:
      "A WordPress application deployed on a three-tier AWS architecture across multiple Availability Zones.",
    points: [
      "Designed a VPC layout with public, private application and database subnets; configured route tables, an Internet Gateway and a NAT Gateway.",
      "Deployed WordPress on EC2 with Apache HTTP Server and PHP, configured connectivity to Amazon RDS MySQL, and worked with DB subnet groups.",
      "Configured Security Groups to control traffic between the Application Load Balancer, application server and database tier.",
      "Created an AMI and configured an ALB target group and Auto Scaling Group to support traffic distribution and application availability.",
      "Configured CloudWatch monitoring and SNS notifications, and practised managed EC2 access using an IAM role with AmazonSSMManagedInstanceCore."
    ],
    tags: ["AWS", "VPC", "EC2", "WordPress", "Apache", "PHP", "ALB", "Target Groups", "Auto Scaling", "RDS MySQL", "IAM", "CloudWatch", "SNS", "NAT Gateway"],
  },
  {
    name: "AWS EFS Shared Storage",
    summary: "A shared-storage setup in which two EC2 Linux web servers serve common website content from Amazon EFS.",
    points: [
      "Configured Amazon EFS shared storage for two EC2 Linux web servers and set network access through the relevant VPC and Security Groups.",
      "Installed Apache on Amazon Linux 2023 and mounted the shared file system using NFS over TLS.",
      "Hosted common website files on EFS and verified that both web servers could serve the same content, demonstrating centralized shared storage."
    ],
    tags: ["AWS", "EC2", "Amazon EFS", "Amazon Linux 2023", "Apache HTTP Server", "NFS over TLS", "VPC", "Security Groups"],
  },
  {
    name: "Jenkins CI/CD Pipeline with Maven and Apache Tomcat on AWS EC2",
    summary:
      "A CI/CD workflow for the Cab Booking web application: source code is obtained from GitHub, built into a WAR artifact with Maven in Jenkins, and deployed to an Apache Tomcat server on a separate EC2 instance.",
    points: [
      "Configured Jenkins to use the GitHub cab-booking repository as the source code repository.",
      "Configured a Maven build using the clean install goal; the build generated taxi-booking-1.0.1.war and Jenkins recorded a successful build.",
      "Configured a Jenkins post-build deployment action to publish the WAR file to the remote Tomcat server.",
      "Configured Tomcat Manager access for deployment and verified that the /webapp context was running and the Taxi Grabber application loaded in a browser."
    ],
    tags: ["AWS EC2", "Git", "GitHub", "Jenkins", "Maven", "CI/CD", "WAR Deployment", "Apache Tomcat"],
  },
];

export const otherWork = {
  name: "Early Detection of Cardiac Arrest in Newborns",
  text: "Worked on data-driven approaches for early prediction of cardiac arrest. The work shaped how I think about monitoring and alerting thresholds.",
};

export const experience = {
  role: "Cloud Computing Intern",
  company: "BDreamz Global Solutions Pvt. Ltd.",
  place: "Bangalore",
  period: "Feb 2026 – Jul 2026",
  points: [
    "Assisted with AWS cloud-infrastructure activities involving virtual machines, cloud storage, networking services and security configurations.",
    "Monitored cloud resources and supported routine system maintenance, building awareness of resource performance and cloud cost-optimization practices.",
    "Supported Linux server-administration activities and learned operational practices related to backups, disaster recovery and cloud security.",
    "Worked with team members on deployment-related activities.",
    "Helped maintain technical documentation for infrastructure tasks and deployment processes."
  ],
};

export const skills = [
  {
    group: "AWS / Cloud",
    items: ["EC2", "VPC", "IAM", "S3", "EBS", "Amazon EFS", "Amazon RDS (MySQL)", "Application Load Balancer", "Target Groups", "Auto Scaling Group", "CloudWatch", "SNS", "Security Groups", "Route 53", "Internet Gateway", "NAT Gateway"]
  },
  {
    group: "Linux / Networking",
    items: ["Red Hat Linux", "Amazon Linux 2023", "Users and Groups", "File Permissions", "File Systems", "Process Management", "Package Management", "Apache HTTP Server", "TCP/IP", "IP Addressing", "Subnetting", "Routing Fundamentals", "Switching Fundamentals", "NFS over TLS"]
  },
  {
    group: "DevOps tools / concepts",
    items: ["Git", "Jenkins", "Ansible", "Terraform / Infrastructure as Code Fundamentals", "CI/CD Pipeline Concepts", "Docker", "Kubernetes", "Maven", "Apache Tomcat"]
  },
  {
    group: "Monitoring",
    items: ["CloudWatch", "Grafana"]
  },
];

export const training = {
  title: "Training coverage",
  points: [
    "Linux (Red Hat OS): users and groups, file permissions, file systems, process and package management.",
    "CCNA Networking Fundamentals: TCP/IP, IP addressing, subnetting, routing and switching fundamentals.",
    "Cloud Computing and DevOps training completed at Besant Technologies."
  ],
};

export const education = {
  degree: "B.E. Computer Science Engineering",
  school: "Dhanalakshmi Srinivasan College of Engineering, Coimbatore",
  period: "2021 – 2025",
  extra: "CGPA 7.2 / 10",
};

export const completedTraining = [
  "Cloud Computing and DevOps — Besant Technologies",
  "Linux (Red Hat OS)",
  "CCNA Networking Fundamentals"
];

export const softSkills = ["Problem-solving", "Critical thinking", "Communication", "Teamwork", "Time management", "Adaptability", "Decision-making", "Attention to detail"];
export const certifications = completedTraining;
