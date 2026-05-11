import {
  Database,
  ShieldCheck,
  Lock,
  Bot,
  Plug,
  Layers,
  Workflow,
  Boxes,
  BriefcaseBusiness,
  MessageSquare,
  BarChart3,
  Blocks,
  Brain,
  Code2,
  CloudCog,
  Cpu,
  Zap,
  ShieldAlert,
  Share2,
  GitBranch,
  Search,
  Settings,
  Sparkles,
  Heart,
  Star,
  Globe,
  Users,
  Building,
  UserCheck,
  Scale,
  Leaf,
} from 'lucide-react'

// Import Images
import imgCoreValues from '../pic/5 Core Values.jpg'
import imgAgentforce from '../pic/Agentforce 360.jpg'
import imgChatter from '../pic/Chatter.png'
import imgCustomization from '../pic/Customization.png'
import imgData360 from '../pic/Data 360.png'
import imgIntegration from '../pic/Integration.png'
import imgLightningUI from '../pic/Lightning UI.jpg'
import imgReports from '../pic/Reports & Analytics.png'

const features = {
  // --- Salesforce Values (Yellow) ---
  core_values: {
    id: 'core_values',
    title: '5 Core Values',
    subtitle: 'Trust & Success',
    description: 'ค่านิยมหลักที่เป็นหัวใจของ Salesforce: Trust, Customer Success, Innovation, Equality, Sustainability',
    icon: Star,
    accentFrom: '#F59E0B',
    accentTo: '#F97316',
    image: imgCoreValues,
    bullets: [
      { icon: ShieldCheck, text: 'Trust: ความปลอดภัยและความเชื่อมั่นอันดับหนึ่ง' },
      { icon: Heart, text: 'Customer Success: ความสำเร็จของคุณคือเป้าหมายของเรา' },
      { icon: Zap, text: 'Innovation: พัฒนานวัตกรรมใหม่ๆ อย่างต่อเนื่อง' },
      { icon: Scale, text: 'Equality: การสร้างความเท่าเทียมในทุกมิติ' },
      { icon: Leaf, text: 'Sustainability: การดำเนินธุรกิจอย่างยั่งยืนเพื่อโลก' },
    ],
  },
  trailblazer: {
    id: 'trailblazer',
    title: 'Trailblazer Community',
    subtitle: 'Giving Back',
    description: 'ชุมชนแห่งการเรียนรู้ร่วมกันและ "Giving Back" ผ่านโมเดล 1-1-1 เพื่อตอบแทนสังคม',
    icon: Users,
    accentFrom: '#F59E0B',
    accentTo: '#D97706',
    bullets: [
      { icon: Globe, text: 'Business as a Platform for Change: ทำธุรกิจเพื่อสังคม' },
      { icon: Users, text: 'Trailblazer: ชุมชนที่เน้นการแบ่งปันความรู้' },
      { icon: Heart, text: '1-1-1 Model: 1% ของพนักงาน ของส่วนผู้ถือหุ้น และของผลิตภัณฑ์ให้กับองค์กรไม่แสวงหาผลกําไร' },
    ],
  },
  data360: {
    id: 'data360',
    title: 'Data 360',
    subtitle: 'Unified Customer Profile',
    description: 'รวบรวมข้อมูลลูกค้าจากทุกช่องทางเพื่อสร้างภาพลักษณ์ลูกค้าที่สมบูรณ์แบบเพียงหนึ่งเดียว',
    icon: Brain,
    accentFrom: '#2563EB',
    accentTo: '#60A5FA',
    image: imgData360,
    bullets: [
      { icon: Share2, text: 'Data Cloud: เชื่อมต่อข้อมูลจากทุกแหล่งแบบ Real-time ทั้งข้อมูลที่มีโครงสร้างและไม่มีโครงสร้าง' },
      { icon: Search, text: 'Identity Resolution: ระบุตัวตนลูกค้าข้ามแพลตฟอร์ม' },
      { icon: Sparkles, text: 'Insights & Analytics: วิเคราะห์พฤติกรรมลูกค้าเชิงลึก' },
    ],
  },

  // --- Platform & Architecture (Blue) ---
  agentforce_360: {
    id: 'agentforce_360',
    title: 'Agentforce 360',
    subtitle: 'Autonomous AI',
    description: 'ระบบ AI Agents รุ่นใหม่ที่เน้นการทำงานอัตโนมัติ (Autonomous) เพื่อเพิ่มประสิทธิภาพสูงสุด',
    icon: Bot,
    accentFrom: '#2563EB',
    accentTo: '#3B82F6',
    image: imgAgentforce,
    bullets: [
      { icon: Cpu, text: 'Autonomous Agents: ทำงานได้เองโดยไม่ต้องรอคำสั่ง' },
      { icon: Workflow, text: 'Reasoning Engine: เข้าใจบริบทและวางแผนงาน' },
      { icon: Zap, text: 'Scalable AI: ขยายการทำงานได้ตามความต้องการธุรกิจ' },
    ],
  },
  architecture_meta: {
    id: 'architecture_meta',
    title: 'Cloud Architecture',
    subtitle: 'Scale & Flex',
    description: 'ฐานรากเทคโนโลยีที่ทำให้ระบบสเกลได้และมีความยืดหยุ่นสูง (Multitenant & Metadata-Driven)',
    icon: Building,
    accentFrom: '#2563EB',
    accentTo: '#06B6D4',
    bullets: [
      { icon: Layers, text: 'Multitenant Cloud: แชร์ทรัพยากรกันแต่ปลอดภัย' },
      { icon: Database, text: 'Metadata-Driven: แยกโครงสร้างออกจากข้อมูลจริง' },
      { icon: Plug, text: 'API-First: ทุกอย่างเชื่อมต่อได้เพื่อทำลายกำแพงข้อมูล' },
    ],
  },
  integration: {
    id: 'integration',
    title: 'Integration',
    subtitle: 'Connected Ecosystem',
    description: 'เชื่อมต่อ Salesforce เข้ากับทุกระบบในองค์กรของคุณอย่างไร้รอยต่อ',
    icon: Plug,
    accentFrom: '#2563EB',
    accentTo: '#60A5FA',
    image: imgIntegration,
    bullets: [
      { icon: Share2, text: 'MuleSoft: เชื่อมต่อ API และข้อมูลจากระบบเก่าและใหม่' },
      { icon: Zap, text: 'AppExchange: ส่วนขยายมากกว่า 5,000 รายการพร้อมใช้งาน' },
      { icon: Blocks, text: 'Event-Driven: ทำงานร่วมกับระบบอื่นแบบ Real-time' },
    ],
  },

  // --- CRM Core & Logic (Green) ---
  core_objects: {
    id: 'core_objects',
    title: 'Core Objects',
    subtitle: 'Leads & Sales',
    description: 'การบริหารจัดการข้อมูลลูกค้าพื้นฐานที่เป็นหัวใจของการขายและบริการ',
    icon: Boxes,
    accentFrom: '#16A34A',
    accentTo: '#22C55E',
    bullets: [
      { icon: BriefcaseBusiness, text: 'Leads, Accounts, Contacts & Opportunities' },
      { icon: Layers, text: 'Data Hierarchy: Object > Record > Field' },
      { icon: Share2, text: 'Unified Data: เปลี่ยนจาก Silos เป็นข้อมูลที่เชื่อมโยงกัน' },
    ],
  },
  lightning_ui: {
    id: 'lightning_ui',
    title: 'Lightning UI',
    subtitle: 'Efficiency',
    description: 'อินเตอร์เฟซยุคใหม่ที่เน้นประสิทธิภาพและการทำงานที่รวดเร็ว',
    icon: Zap,
    accentFrom: '#16A34A',
    accentTo: '#4ADE80',
    image: imgLightningUI,
    bullets: [
      { icon: GitBranch, text: 'Kanban View: จัดการงานด้วยการลากวาง' },
      { icon: Search, text: 'Path: ไกด์ขั้นตอนการขายในแต่ละสเตจ' },
      { icon: Code2, text: 'Lightning Experience: UI ที่ปรับแต่งได้ตามต้องการ' },
    ],
  },
  crmlifecycle: {
    id: 'crmlifecycle',
    title: 'CRM Lifecycle',
    subtitle: 'Customer Journey',
    description: 'จัดการวงจรชีวิตลูกค้าทั้งหมด ตั้งแต่เป็น Lead จนถึงการเป็นลูกค้าที่ซื่อสัตย์',
    icon: Database,
    accentFrom: '#16A34A',
    accentTo: '#10B981',
    bullets: [
      { icon: BriefcaseBusiness, text: 'Lead Management: ติดตามและเปลี่ยนผู้สนใจให้เป็นลูกค้า' },
      { icon: GitBranch, text: 'Opportunity Tracking: จัดการกระบวนการขายในทุกขั้นตอน' },
      { icon: Boxes, text: 'Account & Contact: เก็บข้อมูลบริษัทและผู้ติดต่ออย่างเป็นระบบ' },
    ],
  },
  customization: {
    id: 'customization',
    title: 'Customization',
    subtitle: 'No-Code & Pro-Code',
    description: 'ปรับแต่งระบบให้ตรงกับความต้องการของธุรกิจ ทั้งแบบ Low-Code และ Pro-Code',
    icon: Code2,
    accentFrom: '#16A34A',
    accentTo: '#84CC16',
    image: imgCustomization,
    bullets: [
      { icon: Blocks, text: 'Low-Code Tools: สร้าง App และ Flow ได้ด้วยการลากวาง' },
      { icon: Code2, text: 'Lightning Components: พัฒนา UI ที่สวยงามและตอบสนองไว' },
      { icon: GitBranch, text: 'Apex Development: เขียน Logic ที่ซับซ้อนด้วยภาษาโปรแกรม' },
    ],
  },

  // --- Admin & Security (Red) ---
  security_4layer: {
    id: 'security_4layer',
    title: '4-Layer Security',
    subtitle: 'Protection',
    description: 'มาตรฐานความปลอดภัยที่เข้มงวด ปกป้องข้อมูลตั้งแต่ระดับองค์กรไปจนถึงระดับฟิลด์',
    icon: ShieldCheck,
    accentFrom: '#DC2626',
    accentTo: '#EF4444',
    bullets: [
      { icon: Lock, text: 'Granular Access: คุมสิทธิ์ถึงระดับเรคคอร์ด' },
      { icon: ShieldAlert, text: 'Org/Object/Field/Record Level Security' },
      { icon: UserCheck, text: 'Admin as Trusted Advisor: ผู้ดูแลระบบที่เป็นที่ปรึกษา' },
    ],
  },
  reports_dashboards: {
    id: 'reports_dashboards',
    title: 'Reports & Analytics',
    subtitle: 'Insights',
    description: 'การนำข้อมูลมาสร้าง Visualisation เพื่อดูสถานะธุรกิจแบบ Real-time',
    icon: BarChart3,
    accentFrom: '#2563EB',
    accentTo: '#3B82F6',
    image: imgReports,
    bullets: [
      { icon: MessageSquare, text: 'Chatter: Corporate Memory การสื่อสารภายใน' },
      { icon: Settings, text: 'Reports & Dashboards: กราฟและข้อมูลสรุปแบบสดๆ' },
      { icon: Search, text: 'Visualisation: เห็นภาพรวมธุรกิจได้ทันที' },
    ],
  },
  chatter: {
    id: 'chatter',
    title: 'Chatter',
    subtitle: 'Collaboration',
    description: 'เชื่อมโยงพนักงานและข้อมูลเข้าด้วยกันเพื่อการทำงานร่วมกันที่มีประสิทธิภาพ',
    icon: MessageSquare,
    accentFrom: '#DC2626',
    accentTo: '#FB7185',
    image: imgChatter,
    bullets: [
      { icon: Share2, text: 'Feeds & Groups: ติดตามความเคลื่อนไหวของโครงการ' },
      { icon: Blocks, text: 'File Sharing: แชร์ไฟล์และเอกสารสำคัญในบริบทของงาน' },
      { icon: Sparkles, text: 'Knowledge Sharing: สร้างคลังความรู้ภายในองค์กร' },
    ],
  },

  // --- Primary Categories ---
  values: {
    id: 'values',
    title: 'Salesforce Values',
    subtitle: 'จิตวิญญาณและวัฒนธรรม',
    description: 'เข็มทิศที่ระบุว่าทำไมเราถึงทำสิ่งนี้ (Trust, Success, Innovation, Equality, Sustainability)',
    icon: Sparkles,
    accentFrom: '#F59E0B',
    accentTo: '#F97316',
    bullets: [
      { icon: Star, text: '5 Core Values: Trust, Success, Innovation, Equality, Sustainability' },
      { icon: Globe, text: 'Business as a Platform for Change: 1-1-1 Model' },
      { icon: Users, text: 'Trailblazer Community: เรียนรู้และ Giving Back' },
    ],
  },
  platform: {
    id: 'platform',
    title: 'Platform & Architecture',
    subtitle: 'ฐานรากและเทคโนโลยี',
    description: 'กลไกเบื้องหลังที่ทำให้ระบบสเกลได้ (Multitenant, Metadata, Agentforce, API)',
    icon: CloudCog,
    accentFrom: '#2563EB',
    accentTo: '#06B6D4',
    bullets: [
      { icon: Building, text: 'Multitenant Cloud: แชร์ทรัพยากรกันแต่ปลอดภัย' },
      { icon: Settings, text: 'Metadata-Driven: แยก Layout/Logic ออกจากข้อมูล' },
      { icon: Bot, text: 'Agentforce 360: Autonomous AI Agents' },
      { icon: Brain, text: 'Data 360: Unified Customer Profile' },
      { icon: BarChart3, text: 'Reports & Dashboards: Real-time Analytics' },
    ],
  },
  crmcore: {
    id: 'crmcore',
    title: 'CRM Core & Logic',
    subtitle: 'การจัดการข้อมูลและการใช้งาน',
    description: 'เครื่องมือที่ User ใช้ทำงานจริง (Core Objects, Data Hierarchy, Lightning UI)',
    icon: Database,
    accentFrom: '#16A34A',
    accentTo: '#22C55E',
    bullets: [
      { icon: Boxes, text: 'Core Objects: Leads, Accounts, Contacts, Opportunities' },
      { icon: Layers, text: 'Data Hierarchy: Object > Record > Field' },
      { icon: Zap, text: 'Lightning Experience: Kanban & Path' },
      { icon: Share2, text: 'Unified Data: เชื่อมโยง Disconnected Silos' },
    ],
  },
  adminsecurity: {
    id: 'adminsecurity',
    title: 'Social & Security',
    subtitle: 'การควบคุมและความปลอดภัย',
    description: 'เกราะป้องกันและการวิเคราะห์ (Security Layers, Reports, Chatter, Trusted Advisor)',
    icon: ShieldCheck,
    accentFrom: '#DC2626',
    accentTo: '#F43F5E',
    bullets: [
      { icon: Lock, text: '4-Layer Security: คุมสิทธิ์ Org ถึง Record' },
      { icon: MessageSquare, text: 'Chatter: Corporate Memory & Collaboration' },
      { icon: UserCheck, text: 'Admin as Trusted Advisor: System Management' },
    ],
  },
}

export default features

