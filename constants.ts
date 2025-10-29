
import React from 'react';
import type { NavLink, Service, FocusArea, ProcessStep, Founder, Product, Job } from './types';
import { CyberSecurityIcon, IoTIcon, BlockchainIcon, MachineLearningIcon, WebDevIcon, MobileDevIcon, ManagedITIcon, ConsultingIcon, DigitalMarketingIcon, DevOpsIcon, MobilityIcon, DigitalizationIcon, DataAIIcon, CloudIcon, CrmIcon, MisIcon, EmailIcon, LmsIcon } from './components/Icons';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Our Products', path: '/products' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact', path: '/contact' },
];

export const FOCUS_AREAS: FocusArea[] = [
    { title: 'Cyber Security', description: 'Protecting your digital assets with robust security solutions.', icon: CyberSecurityIcon },
    { title: 'Internet of Things (IoT)', description: 'Connecting devices and data to drive smarter operations.', icon: IoTIcon },
    { title: 'Block Chain', description: 'Building secure, decentralized systems for modern business.', icon: BlockchainIcon },
    { title: 'Machine Learning', description: 'Leveraging AI to unlock insights and automate processes.', icon: MachineLearningIcon },
];

export const ALL_SERVICES: Service[] = [
    { 
        slug: 'web-application-development', 
        title: 'Web Application Development', 
        shortDescription: 'Drawing from our extensive experience in application design and development, we help clients implement robust solutions.',
        // FIX: Replaced JSX with React.createElement to be compatible with .ts files.
        longDescription: (
            React.createElement(React.Fragment, null,
                React.createElement('p', { className: 'mb-4' }, 'Our team specializes in creating websites that adapt seamlessly to all devices, ensuring an optimal user experience across desktops, tablets, and smartphones.'),
                React.createElement('h3', { className: 'text-xl font-semibold text-white mb-2' }, 'Modern Frameworks'),
                React.createElement('p', { className: 'mb-4' }, 'We leverage the latest Solutions such as React, Angular, and Vue.js to build fast, efficient, and interactive web applications that meet your specific business needs.'),
                React.createElement('h3', { className: 'text-xl font-semibold text-white mb-2' }, 'e-Commerce Solutions'),
                React.createElement('p', { className: 'mb-4' }, 'From small online stores to large-scale marketplaces, we develop robust e-commerce platforms that drive sales and enhance customer engagement.'),
                React.createElement('h3', { className: 'text-xl font-semibold text-white mb-2' }, '24x7 Support'),
                React.createElement('p', null, 'IAT Solutions is committed to your success with round-the-clock support, ensuring your applications are always running smoothly.')
            )
        ),
        icon: WebDevIcon 
    },
    { 
        slug: 'mobile-application-development', 
        title: 'Mobile Application Development', 
        shortDescription: 'At IAT Solutions, we excel in creating powerful mobile applications that not only meet the highest industry standards.',
        longDescription: 'At IAT Solutions, we excel in creating powerful mobile applications that not only meet the highest industry standards but also deliver exceptional user experiences. Our team of skilled developers is proficient in both native and cross-platform development, ensuring your app reaches the widest possible audience. We focus on performance, security, and scalability to build apps that grow with your business.',
        icon: MobileDevIcon
    },
    { 
        slug: 'managed-it-services', 
        title: 'Managed IT Services', 
        shortDescription: 'At IAT Technologies, we offer Managed IT Services to help you streamline your operations, reduce costs.',
        longDescription: 'At IAT Technologies, we offer Managed IT Services to help you streamline your operations, reduce costs, and enhance productivity. Our comprehensive suite of services includes proactive monitoring, maintenance, and management of your IT infrastructure. We handle the technology so you can focus on your core business objectives.',
        icon: ManagedITIcon
    },
    { 
        slug: 'professional-consulting', 
        title: 'Professional Consulting', 
        shortDescription: 'At IAT Solutions, we understand that navigating the complexities of today’s technological landscape requires.',
        longDescription: 'At IAT Solutions, we understand that navigating the complexities of today’s technological landscape requires expert guidance. Our professional consulting services provide strategic insights and actionable recommendations to help you make informed technology decisions. We partner with you to align your IT strategy with your business goals, driving innovation and competitive advantage.',
        icon: ConsultingIcon
    },
    { 
        slug: 'digital-marketing', 
        title: 'Digital Marketing', 
        shortDescription: 'Our team of skilled marketers helps assess your brand’s needs to create powerful strategies that boost engagement and conversions.',
        longDescription: 'Without effective digital marketing, your app or site is dead to the online crowd. Our team of skilled marketers helps assess your brand’s needs to create powerful strategies that boost engagement and conversions. From SEO and content marketing to social media and PPC campaigns, we drive measurable results.',
        icon: DigitalMarketingIcon
    },
    { 
        slug: 'cyber-security', 
        title: 'Cyber Security', 
        shortDescription: 'Identify, audit, and mitigate security risks through continuous monitoring and system hardening.',
        longDescription: 'In an increasingly connected world, protecting your digital assets is paramount. We identify, audit, and mitigate security risks through continuous monitoring and system hardening. Our cybersecurity services provide comprehensive protection against threats, ensuring the integrity and confidentiality of your data.',
        icon: CyberSecurityIcon
    },
    { 
        slug: 'devops-solutions-and-services', 
        title: 'DevOps Solutions and Services', 
        shortDescription: 'DevOps is not just about automation — it’s a cultural shift that transforms how teams collaborate and deliver value.',
        longDescription: 'DevOps is not just about automation — it’s a cultural shift that transforms how teams collaborate and deliver value. Our DevOps solutions and services help you accelerate your software development lifecycle, improve deployment frequency, and achieve higher quality releases through automation and streamlined workflows.',
        icon: DevOpsIcon
    },
    { 
        slug: 'mobility-services', 
        title: 'Mobility Services', 
        shortDescription: 'We provide end-to-end mobility services—from strategy and design to development and testing of mobile applications.',
        longDescription: 'We provide end-to-end mobility services—from strategy and design to development and testing of mobile applications. Our goal is to create seamless mobile experiences that connect you with your customers anytime, anywhere. We help you harness the power of mobile to drive business growth and innovation.',
        icon: MobilityIcon
    },
    { 
        slug: 'digitalization', 
        title: 'Digitalization', 
        shortDescription: 'Our digitalization service helps businesses like yours achieve better outcomes by strategically adopting technology.',
        longDescription: 'Our digitalization service helps businesses like yours achieve better outcomes by strategically adopting technology. We assist in transforming your business processes and models to leverage digital technologies, enhancing efficiency, customer experience, and unlocking new revenue streams.',
        icon: DigitalizationIcon
    },
    { 
        slug: 'data-and-ai-services', 
        title: 'Data & AI Services', 
        shortDescription: 'Data serves as the foundation for informed strategic decisions. Ensuring that high-quality data is readily available.',
        longDescription: 'Data serves as the foundation for informed strategic decisions. Ensuring that high-quality data is readily available is crucial. We help you unlock the power of your data with our advanced AI and data analytics services. From data warehousing to machine learning models, we turn your data into actionable insights.',
        icon: DataAIIcon
    },
    { 
        slug: 'cloud-enablement', 
        title: 'Cloud Enablement', 
        shortDescription: 'As your cloud consulting and implementation partner, we can migrate your workloads to the cloud.',
        longDescription: 'As your cloud consulting and implementation partner, we can migrate your workloads, modernize your applications, and manage your cloud infrastructure. We help you leverage the scalability, flexibility, and cost-efficiency of the cloud to drive business agility and innovation.',
        icon: CloudIcon
    },
];

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
    { step: '01', title: 'Discovery & Planning', description: 'We begin with in-depth consultations to understand your goals, requirements, and challenges, forming a solid project foundation.' },
    { step: '02', title: 'Designing & Prototyping', description: 'Our designers create wireframes and interactive prototypes, visualizing the user experience and refining the product’s look and feel.' },
    { step: '03', title: 'Agile Development', description: 'Using agile methodologies, we develop the product in iterative sprints, ensuring flexibility and continuous feedback throughout the process.' },
    { step: '04', title: 'Testing & Quality Assurance', description: 'Our QA team rigorously tests each component, ensuring the final product is stable, secure, and free of bugs.' },
    { step: '05', title: 'Deployment & Beyond', description: 'We manage the deployment process for a seamless launch. Post-launch, we provide ongoing support, maintenance, and updates.' },
];

export const FOUNDERS: Founder[] = [
    { name: 'A. R. Nallathambi', title: 'President', description: 'Over 33 years of experience in the IT industry providing training, placement, and development services, focusing on latest technologies like AI, Data Science, Cybersecurity, and Cloud.', imageUrl: 'https://picsum.photos/seed/AR/400/400' },
    { name: 'S. Nagarajan', title: 'General Manager', description: 'Over two decades of experience in software development, testing, cloud computing, and blockchain. Certified AWS Cloud Practitioner, AWS DevOps Engineer, and Scrum Master.', imageUrl: 'https://picsum.photos/seed/SN/400/400' },
    { name: 'Rajkumar A', title: 'Senior Manager-Operations', description: 'Over two decades experience in QA & DevOps across Oil & Gas, eCommerce, Banking, and Publishing. Certified Lean Six Sigma.', imageUrl: 'https://picsum.photos/seed/RA/400/400' },
    { name: 'Parvathy', title: 'Manager-HR', description: 'Veteran in ITES and HR Management, seasoned engineer with 30+ years of experience in ITES domain with international clients.', imageUrl: 'https://picsum.photos/seed/P/400/400' },
    { name: 'Anjana', title: 'Manager-Business Development (UK)', description: 'Leads our business development efforts in the UK region, fostering growth and strategic partnerships.', imageUrl: 'https://picsum.photos/seed/A/400/400' },
];

export const PRODUCTS: Product[] = [
    { name: 'Customer Relationship Management (CRM)', description: 'A comprehensive CRM to manage your customer interactions, streamline processes and improve profitability.', icon: CrmIcon },
    { name: 'Management Information System (MIS)', description: 'An integrated MIS for informed decision making, providing timely and accurate information to manage your organization.', icon: MisIcon },
    { name: 'Bulk e-Mail', description: 'A powerful tool for your email marketing campaigns, enabling you to reach a large audience with ease and efficiency.', icon: EmailIcon },
    { name: 'Learning Management System (LMS)', description: 'A robust LMS to create, distribute, and manage educational content and training programs for your organization.', icon: LmsIcon },
];

export const JOBS: Job[] = [
    { title: 'Senior React Developer', location: 'Chennai, India', description: 'We are looking for an experienced React Developer to join our team. Must have 5+ years of experience with React, TypeScript, and state management libraries.' },
    { title: 'DevOps Engineer', location: 'Remote', description: 'Seeking a skilled DevOps Engineer with expertise in AWS, Kubernetes, and CI/CD pipelines to automate and streamline our operations.' },
    { title: 'UI/UX Designer', location: 'Chennai, India', description: 'Creative UI/UX Designer needed to design intuitive and engaging user interfaces for our web and mobile applications. Proficiency in Figma and Adobe XD is a must.' },
    { title: 'Project Manager', location: 'Chennai, India', description: 'An experienced Project Manager to lead our development teams, ensuring projects are delivered on time, within scope, and on budget. Agile certification is a plus.' },
];
