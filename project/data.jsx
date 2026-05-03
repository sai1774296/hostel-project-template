// Mock data for Hostel Prototype — Hyderabad-flavored
// Single property: "Sai Krishna Boys Hostel" in Madhapur

const PROPERTY = {
  name: "Sai Krishna Residency",
  type: "Boys PG",
  area: "Madhapur, Hyderabad",
  address: "Plot 14, Ayyappa Society, Madhapur, Hyderabad 500081",
  totalRooms: 18,
  totalBeds: 48,
  occupied: 41,
  vacant: 7,
  monthlyCollection: 412000,
  expectedCollection: 478000,
  pendingDues: 66000,
  advanceHeld: 824000,
};

const SHARING_TYPES = {
  1: { label: "1-Share (Private)", rent: 16500, deposit: 33000, color: "#7c3aed" },
  2: { label: "2-Share", rent: 11500, deposit: 23000, color: "#0891b2" },
  3: { label: "3-Share", rent: 9000,  deposit: 18000, color: "#059669" },
  4: { label: "4-Share", rent: 7500,  deposit: 15000, color: "#d97706" },
};

// Status palette
const STATUS = {
  paid:     { label: "Paid",     fg: "#15803d", bg: "#dcfce7", dot: "#22c55e" },
  due:      { label: "Due",      fg: "#a16207", bg: "#fef9c3", dot: "#eab308" },
  overdue:  { label: "Overdue",  fg: "#b91c1c", bg: "#fee2e2", dot: "#ef4444" },
  partial:  { label: "Partial",  fg: "#9a3412", bg: "#ffedd5", dot: "#f97316" },
  advance:  { label: "Advance",  fg: "#1d4ed8", bg: "#dbeafe", dot: "#3b82f6" },
  vacant:   { label: "Vacant",   fg: "#475569", bg: "#f1f5f9", dot: "#94a3b8" },
};

// Hyderabad-flavored names
const RESIDENTS = [
  { id: "R001", name: "Rohit Reddy",       phone: "98480 12340", room: "101", bed: "A", share: 2, joined: "2024-08-12", rent: 11500, status: "paid",    paidOn: "2026-04-03", dues: 0,     advance: 23000, occupation: "Software Engineer · TCS",      college: null,                   age: 24, hometown: "Warangal" },
  { id: "R002", name: "Karthik Vemula",    phone: "99490 22156", room: "101", bed: "B", share: 2, joined: "2024-11-04", rent: 11500, status: "paid",    paidOn: "2026-04-02", dues: 0,     advance: 23000, occupation: "Software Engineer · Infosys",  college: null,                   age: 26, hometown: "Khammam" },
  { id: "R003", name: "Sai Teja Boddu",    phone: "70323 45612", room: "102", bed: "A", share: 1, joined: "2025-01-20", rent: 16500, status: "paid",    paidOn: "2026-04-01", dues: 0,     advance: 33000, occupation: "Product Designer · Freelance", college: null,                   age: 28, hometown: "Vijayawada" },
  { id: "R004", name: "Arjun Pillai",      phone: "63045 78912", room: "103", bed: "A", share: 3, joined: "2025-03-15", rent: 9000,  status: "due",     paidOn: null,         dues: 9000,  advance: 18000, occupation: "MBA student · ISB",            college: "ISB Hyderabad",        age: 23, hometown: "Kochi" },
  { id: "R005", name: "Manoj Kumar",       phone: "94400 11223", room: "103", bed: "B", share: 3, joined: "2024-06-08", rent: 9000,  status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 18000, occupation: "Junior Dev · Mindtree",        college: null,                   age: 22, hometown: "Karimnagar" },
  { id: "R006", name: "Praveen Nallamothu",phone: "98660 90123", room: "103", bed: "C", share: 3, joined: "2025-09-12", rent: 9000,  status: "overdue", paidOn: null,         dues: 18000, advance: 18000, occupation: "Backend Engineer · Wipro",     college: null,                   age: 25, hometown: "Guntur" },
  { id: "R007", name: "Vivek Anand",       phone: "78936 55401", room: "104", bed: "A", share: 4, joined: "2025-07-22", rent: 7500,  status: "paid",    paidOn: "2026-04-05", dues: 0,     advance: 15000, occupation: "Civil Services aspirant",      college: "RC Reddy IAS",         age: 24, hometown: "Nizamabad" },
  { id: "R008", name: "Bharath Goud",      phone: "84660 12009", room: "104", bed: "B", share: 4, joined: "2025-08-01", rent: 7500,  status: "paid",    paidOn: "2026-04-06", dues: 0,     advance: 15000, occupation: "Civil Services aspirant",      college: "RC Reddy IAS",         age: 23, hometown: "Mahbubnagar" },
  { id: "R009", name: "Yashwanth Goud",    phone: "70757 88210", room: "104", bed: "C", share: 4, joined: "2025-10-14", rent: 7500,  status: "partial", paidOn: "2026-04-08", dues: 3500,  advance: 15000, occupation: "Civil Services aspirant",      college: "RC Reddy IAS",         age: 22, hometown: "Adilabad" },
  { id: "R010", name: "Naveen Chandra",    phone: "99899 56312", room: "104", bed: "D", share: 4, joined: "2025-12-02", rent: 7500,  status: "due",     paidOn: null,         dues: 7500,  advance: 15000, occupation: "GATE aspirant",                college: "ACE Engineering",      age: 21, hometown: "Hanamkonda" },
  { id: "R011", name: "Akhil Shanmukh",    phone: "97041 33288", room: "105", bed: "A", share: 2, joined: "2024-12-18", rent: 11500, status: "paid",    paidOn: "2026-04-03", dues: 0,     advance: 23000, occupation: "Data Analyst · Cognizant",     college: null,                   age: 25, hometown: "Rajahmundry" },
  { id: "R012", name: "Suresh Bandi",      phone: "63841 90012", room: "105", bed: "B", share: 2, joined: "2025-02-10", rent: 11500, status: "paid",    paidOn: "2026-04-02", dues: 0,     advance: 23000, occupation: "QA Engineer · Capgemini",      college: null,                   age: 27, hometown: "Eluru" },
  { id: "R013", name: "Harsha Vardhan",    phone: "70757 12399", room: "201", bed: "A", share: 1, joined: "2024-09-30", rent: 16500, status: "paid",    paidOn: "2026-04-01", dues: 0,     advance: 33000, occupation: "Senior Engineer · Microsoft",  college: null,                   age: 29, hometown: "Visakhapatnam" },
  { id: "R014", name: "Nikhil Reddy",      phone: "94400 56781", room: "202", bed: "A", share: 2, joined: "2025-04-05", rent: 11500, status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 23000, occupation: "Frontend Engineer · Amazon",   college: null,                   age: 26, hometown: "Tirupati" },
  { id: "R015", name: "Sandeep Yadav",     phone: "98851 23488", room: "202", bed: "B", share: 2, joined: "2025-06-19", rent: 11500, status: "due",     paidOn: null,         dues: 11500, advance: 23000, occupation: "DevOps · Deloitte",            college: null,                   age: 28, hometown: "Karimnagar" },
  { id: "R016", name: "Rakesh Kalyan",     phone: "70323 09817", room: "203", bed: "A", share: 3, joined: "2024-10-25", rent: 9000,  status: "paid",    paidOn: "2026-04-03", dues: 0,     advance: 18000, occupation: "Civil Engineer · L&T",         college: null,                   age: 24, hometown: "Suryapet" },
  { id: "R017", name: "Sumanth Kasireddy", phone: "98480 71029", room: "203", bed: "B", share: 3, joined: "2025-05-11", rent: 9000,  status: "paid",    paidOn: "2026-04-05", dues: 0,     advance: 18000, occupation: "MBA student · IIM-V",          college: "IIM Visakhapatnam",    age: 25, hometown: "Vijayawada" },
  { id: "R018", name: "Charan Tej",        phone: "63045 12387", room: "203", bed: "C", share: 3, joined: "2025-08-30", rent: 9000,  status: "paid",    paidOn: "2026-04-06", dues: 0,     advance: 18000, occupation: "Java Developer · Tech Mahindra", college: null,                 age: 23, hometown: "Nellore" },
  { id: "R019", name: "Mahesh Babu Y",     phone: "84660 33421", room: "204", bed: "A", share: 4, joined: "2025-11-22", rent: 7500,  status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 15000, occupation: "B.Tech 4th yr",                college: "VNR VJIET",            age: 21, hometown: "Khammam" },
  { id: "R020", name: "Tarun Kumar",       phone: "97041 89221", room: "204", bed: "B", share: 4, joined: "2025-12-08", rent: 7500,  status: "advance", paidOn: "2026-04-30", dues: 0,     advance: 22500, occupation: "B.Tech 4th yr",                college: "VNR VJIET",            age: 21, hometown: "Warangal" },
  { id: "R021", name: "Dheeraj P",         phone: "99899 12340", room: "204", bed: "C", share: 4, joined: "2026-01-15", rent: 7500,  status: "paid",    paidOn: "2026-04-03", dues: 0,     advance: 15000, occupation: "B.Tech 3rd yr",                college: "VNR VJIET",            age: 20, hometown: "Hyderabad" },
  { id: "R022", name: "Sreekanth M",       phone: "98851 90011", room: "205", bed: "A", share: 2, joined: "2024-07-04", rent: 11500, status: "paid",    paidOn: "2026-04-02", dues: 0,     advance: 23000, occupation: "Senior Analyst · Accenture",   college: null,                   age: 28, hometown: "Mancherial" },
  { id: "R023", name: "Pradeep Goud",      phone: "78936 11290", room: "205", bed: "B", share: 2, joined: "2024-05-15", rent: 11500, status: "overdue", paidOn: null,         dues: 23000, advance: 23000, occupation: "Sales Manager · Byju's",       college: null,                   age: 30, hometown: "Hyderabad" },
  { id: "R024", name: "Aakash Reddy",      phone: "94400 78821", room: "301", bed: "A", share: 1, joined: "2025-02-28", rent: 16500, status: "paid",    paidOn: "2026-04-01", dues: 0,     advance: 33000, occupation: "Lead Engineer · Salesforce",   college: null,                   age: 31, hometown: "Hyderabad" },
  { id: "R025", name: "Phani Krishna",     phone: "70323 56700", room: "302", bed: "A", share: 2, joined: "2025-03-20", rent: 11500, status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 23000, occupation: "ML Engineer · Qualcomm",       college: null,                   age: 27, hometown: "Bhimavaram" },
  { id: "R026", name: "Vamshi Kumar",      phone: "63841 22198", room: "302", bed: "B", share: 2, joined: "2025-09-08", rent: 11500, status: "paid",    paidOn: "2026-04-05", dues: 0,     advance: 23000, occupation: "iOS Developer · PayPal",       college: null,                   age: 26, hometown: "Kakinada" },
  { id: "R027", name: "Anil Kumar Y",      phone: "98480 33019", room: "303", bed: "A", share: 3, joined: "2024-08-17", rent: 9000,  status: "paid",    paidOn: "2026-04-03", dues: 0,     advance: 18000, occupation: "Civils aspirant",              college: "RC Reddy IAS",         age: 26, hometown: "Karimnagar" },
  { id: "R028", name: "Goutham Sai",       phone: "99490 12087", room: "303", bed: "B", share: 3, joined: "2025-04-20", rent: 9000,  status: "due",     paidOn: null,         dues: 9000,  advance: 18000, occupation: "Civils aspirant",              college: "RC Reddy IAS",         age: 24, hometown: "Mahbubnagar" },
  { id: "R029", name: "Lokesh Reddy",      phone: "70757 88123", room: "303", bed: "C", share: 3, joined: "2025-10-30", rent: 9000,  status: "paid",    paidOn: "2026-04-06", dues: 0,     advance: 18000, occupation: "Junior SDE · Oracle",          college: null,                   age: 23, hometown: "Tirupati" },
  { id: "R030", name: "Saketh Patnaik",    phone: "98851 67200", room: "304", bed: "A", share: 4, joined: "2025-11-11", rent: 7500,  status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 15000, occupation: "B.Tech 4th yr",                college: "Mahindra Univ",        age: 21, hometown: "Kakinada" },
  { id: "R031", name: "Krishna Vamsi",     phone: "94400 11890", room: "304", bed: "B", share: 4, joined: "2025-12-14", rent: 7500,  status: "paid",    paidOn: "2026-04-05", dues: 0,     advance: 15000, occupation: "B.Tech 4th yr",                college: "Mahindra Univ",        age: 22, hometown: "Vijayawada" },
  { id: "R032", name: "Rakesh Varma",      phone: "63045 99012", room: "304", bed: "C", share: 4, joined: "2026-02-05", rent: 7500,  status: "paid",    paidOn: "2026-04-08", dues: 0,     advance: 15000, occupation: "B.Tech 3rd yr",                college: "Mahindra Univ",        age: 20, hometown: "Eluru" },
  { id: "R033", name: "Vinod Reddy",       phone: "97041 22344", room: "305", bed: "A", share: 2, joined: "2024-12-03", rent: 11500, status: "paid",    paidOn: "2026-04-02", dues: 0,     advance: 23000, occupation: "Product Manager · Razorpay",   college: null,                   age: 30, hometown: "Hyderabad" },
  { id: "R034", name: "Surya Tej",         phone: "78936 89001", room: "305", bed: "B", share: 2, joined: "2025-05-25", rent: 11500, status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 23000, occupation: "Senior Designer · Swiggy",     college: null,                   age: 28, hometown: "Visakhapatnam" },
  { id: "R035", name: "Sai Charan",        phone: "98480 56712", room: "401", bed: "A", share: 1, joined: "2025-06-30", rent: 16500, status: "paid",    paidOn: "2026-04-01", dues: 0,     advance: 33000, occupation: "Engineering Manager · Uber",   college: null,                   age: 33, hometown: "Hyderabad" },
  { id: "R036", name: "Hemanth Krishna",   phone: "99490 78890", room: "402", bed: "A", share: 2, joined: "2024-10-08", rent: 11500, status: "paid",    paidOn: "2026-04-03", dues: 0,     advance: 23000, occupation: "Backend Engineer · Flipkart",  college: null,                   age: 27, hometown: "Karimnagar" },
  { id: "R037", name: "Akash Pillai",      phone: "70323 11099", room: "402", bed: "B", share: 2, joined: "2025-07-19", rent: 11500, status: "paid",    paidOn: "2026-04-05", dues: 0,     advance: 23000, occupation: "DevOps · Zoho",                college: null,                   age: 25, hometown: "Trivandrum" },
  { id: "R038", name: "Mohit Reddy",       phone: "63841 22890", room: "403", bed: "A", share: 3, joined: "2025-08-04", rent: 9000,  status: "due",     paidOn: null,         dues: 9000,  advance: 18000, occupation: "MBA student · IIM-V",          college: "IIM Visakhapatnam",    age: 24, hometown: "Khammam" },
  { id: "R039", name: "Shashank G",        phone: "94400 90234", room: "403", bed: "B", share: 3, joined: "2025-09-22", rent: 9000,  status: "paid",    paidOn: "2026-04-04", dues: 0,     advance: 18000, occupation: "Frontend Engineer · Zomato",   college: null,                   age: 25, hometown: "Hyderabad" },
  { id: "R040", name: "Shiva Sai",         phone: "84660 11290", room: "403", bed: "C", share: 3, joined: "2026-03-01", rent: 9000,  status: "paid",    paidOn: "2026-04-06", dues: 0,     advance: 18000, occupation: "Junior SDE · Postman",         college: null,                   age: 23, hometown: "Suryapet" },
  { id: "R041", name: "Vamshi Krishna B",  phone: "70757 56000", room: "404", bed: "A", share: 4, joined: "2025-10-15", rent: 7500,  status: "paid",    paidOn: "2026-04-05", dues: 0,     advance: 15000, occupation: "B.Tech 4th yr",                college: "Vasavi College",       age: 21, hometown: "Mahbubnagar" },
];

// Build rooms from residents (18 rooms across 4 floors)
const ROOM_MAP = {
  "101": { share: 2, capacity: 2, floor: 1 }, "102": { share: 1, capacity: 1, floor: 1 },
  "103": { share: 3, capacity: 3, floor: 1 }, "104": { share: 4, capacity: 4, floor: 1 },
  "105": { share: 2, capacity: 2, floor: 1 },
  "201": { share: 1, capacity: 1, floor: 2 }, "202": { share: 2, capacity: 2, floor: 2 },
  "203": { share: 3, capacity: 3, floor: 2 }, "204": { share: 4, capacity: 4, floor: 2 },
  "205": { share: 2, capacity: 2, floor: 2 },
  "301": { share: 1, capacity: 1, floor: 3 }, "302": { share: 2, capacity: 2, floor: 3 },
  "303": { share: 3, capacity: 3, floor: 3 }, "304": { share: 4, capacity: 4, floor: 3 },
  "305": { share: 2, capacity: 2, floor: 3 },
  "401": { share: 1, capacity: 1, floor: 4 }, "402": { share: 2, capacity: 2, floor: 4 },
  "403": { share: 3, capacity: 3, floor: 4 }, "404": { share: 4, capacity: 4, floor: 4 },
};

// Reservations / pending bookings
const RESERVATIONS = [
  { id: "B001", name: "Aditya Verma",   phone: "98765 11234", share: 2, requestedRoom: "402", joinDate: "2026-05-10", source: "NoBroker",  advance: 23000, status: "confirmed", note: "Software Engineer at Cognizant. Veg." },
  { id: "B002", name: "Pranav Reddy",    phone: "94400 56789", share: 4, requestedRoom: null,  joinDate: "2026-05-08", source: "Walk-in",   advance: 15000, status: "confirmed", note: "B.Tech 3rd year, Vasavi College." },
  { id: "B003", name: "Hari Krishna",    phone: "70323 88001", share: 3, requestedRoom: "403", joinDate: "2026-05-15", source: "Reference", advance: 0,     status: "pending_advance", note: "Reference from Rohit Reddy (R001)." },
  { id: "B004", name: "Suhaas Boga",     phone: "98480 22011", share: 1, requestedRoom: "201", joinDate: "2026-05-20", source: "Magicbricks", advance: 33000, status: "confirmed", note: "Senior Manager at Deloitte. Long-term." },
  { id: "B005", name: "Kalyan Vinta",    phone: "63045 67712", share: 2, requestedRoom: null,  joinDate: "2026-05-25", source: "Instagram", advance: 0,     status: "site_visit", note: "Visited yesterday, deciding." },
];

// Vacating
const VACATING = [
  { id: "V001", residentId: "R002", name: "Karthik Vemula",   share: 2, room: "101", noticeDate: "2026-04-15", vacateDate: "2026-05-15", reason: "Moving to Bangalore for new job", refundDue: 23000, deductions: 0,    status: "notice_given" },
  { id: "V002", residentId: "R023", name: "Pradeep Goud",     share: 2, room: "205", noticeDate: "2026-04-22", vacateDate: "2026-05-22", reason: "Buying own flat in Kondapur",       refundDue: 0,     deductions: 23000,status: "notice_given", note: "Refund offset by ₹23,000 overdue rent." },
  { id: "V003", residentId: "R019", name: "Mahesh Babu Y",    share: 4, room: "204", noticeDate: "2026-03-30", vacateDate: "2026-04-30", reason: "Internship in Pune",                refundDue: 13500, deductions: 1500, status: "vacating_today",  note: "₹1,500 deducted for room damage." },
];

// Payment history (last 60 days, ledger style)
const PAYMENTS = [
  { id: "P0421", date: "2026-04-08", residentId: "R032", name: "Rakesh Varma",   amount: 7500,  method: "UPI",          ref: "UPI/426543287",     forMonth: "April 2026" },
  { id: "P0420", date: "2026-04-08", residentId: "R009", name: "Yashwanth Goud", amount: 4000,  method: "Cash",         ref: "Receipt #421",      forMonth: "April 2026", note: "Partial" },
  { id: "P0419", date: "2026-04-06", residentId: "R029", name: "Lokesh Reddy",   amount: 9000,  method: "UPI",          ref: "UPI/426541190",     forMonth: "April 2026" },
  { id: "P0418", date: "2026-04-06", residentId: "R040", name: "Shiva Sai",      amount: 9000,  method: "Bank Transfer",ref: "NEFT/XX91872",      forMonth: "April 2026" },
  { id: "P0417", date: "2026-04-06", residentId: "R018", name: "Charan Tej",     amount: 9000,  method: "UPI",          ref: "UPI/426530982",     forMonth: "April 2026" },
  { id: "P0416", date: "2026-04-06", residentId: "R008", name: "Bharath Goud",   amount: 7500,  method: "UPI",          ref: "UPI/426519810",     forMonth: "April 2026" },
  { id: "P0415", date: "2026-04-05", residentId: "R007", name: "Vivek Anand",    amount: 7500,  method: "UPI",          ref: "UPI/426502190",     forMonth: "April 2026" },
  { id: "P0414", date: "2026-04-05", residentId: "R017", name: "Sumanth Kasireddy", amount: 9000, method: "UPI",        ref: "UPI/426488731",     forMonth: "April 2026" },
  { id: "P0413", date: "2026-04-05", residentId: "R026", name: "Vamshi Kumar",   amount: 11500, method: "UPI",          ref: "UPI/426471129",     forMonth: "April 2026" },
  { id: "P0412", date: "2026-04-05", residentId: "R031", name: "Krishna Vamsi",  amount: 7500,  method: "UPI",          ref: "UPI/426459822",     forMonth: "April 2026" },
  { id: "P0411", date: "2026-04-05", residentId: "R034", name: "Surya Tej",      amount: 11500, method: "Bank Transfer",ref: "NEFT/XX91890",      forMonth: "April 2026" },
  { id: "P0410", date: "2026-04-05", residentId: "R037", name: "Akash Pillai",   amount: 11500, method: "UPI",          ref: "UPI/426442181",     forMonth: "April 2026" },
  { id: "P0409", date: "2026-04-04", residentId: "R005", name: "Manoj Kumar",    amount: 9000,  method: "UPI",          ref: "UPI/426419872",     forMonth: "April 2026" },
  { id: "P0408", date: "2026-04-04", residentId: "R014", name: "Nikhil Reddy",   amount: 11500, method: "UPI",          ref: "UPI/426408710",     forMonth: "April 2026" },
  { id: "P0407", date: "2026-04-04", residentId: "R025", name: "Phani Krishna",  amount: 11500, method: "UPI",          ref: "UPI/426391827",     forMonth: "April 2026" },
  { id: "P0406", date: "2026-04-04", residentId: "R030", name: "Saketh Patnaik", amount: 7500,  method: "UPI",          ref: "UPI/426378212",     forMonth: "April 2026" },
  { id: "P0405", date: "2026-04-03", residentId: "R001", name: "Rohit Reddy",    amount: 11500, method: "UPI",          ref: "UPI/426351198",     forMonth: "April 2026" },
  { id: "P0404", date: "2026-04-03", residentId: "R011", name: "Akhil Shanmukh", amount: 11500, method: "UPI",          ref: "UPI/426338190",     forMonth: "April 2026" },
  { id: "P0403", date: "2026-04-03", residentId: "R016", name: "Rakesh Kalyan",  amount: 9000,  method: "UPI",          ref: "UPI/426320182",     forMonth: "April 2026" },
  { id: "P0402", date: "2026-04-03", residentId: "R021", name: "Dheeraj P",      amount: 7500,  method: "UPI",          ref: "UPI/426310881",     forMonth: "April 2026" },
  { id: "P0401", date: "2026-04-03", residentId: "R027", name: "Anil Kumar Y",   amount: 9000,  method: "Cash",         ref: "Receipt #420",      forMonth: "April 2026" },
  { id: "P0400", date: "2026-04-02", residentId: "R002", name: "Karthik Vemula", amount: 11500, method: "UPI",          ref: "UPI/426258182",     forMonth: "April 2026" },
  { id: "P0399", date: "2026-04-02", residentId: "R012", name: "Suresh Bandi",   amount: 11500, method: "UPI",          ref: "UPI/426241890",     forMonth: "April 2026" },
  { id: "P0398", date: "2026-04-02", residentId: "R022", name: "Sreekanth M",    amount: 11500, method: "UPI",          ref: "UPI/426229911",     forMonth: "April 2026" },
  { id: "P0397", date: "2026-04-02", residentId: "R033", name: "Vinod Reddy",    amount: 11500, method: "Bank Transfer",ref: "NEFT/XX91812",      forMonth: "April 2026" },
  { id: "P0396", date: "2026-04-01", residentId: "R003", name: "Sai Teja Boddu", amount: 16500, method: "UPI",          ref: "UPI/426119082",     forMonth: "April 2026" },
  { id: "P0395", date: "2026-04-01", residentId: "R013", name: "Harsha Vardhan", amount: 16500, method: "UPI",          ref: "UPI/426108221",     forMonth: "April 2026" },
  { id: "P0394", date: "2026-04-01", residentId: "R024", name: "Aakash Reddy",   amount: 16500, method: "Bank Transfer",ref: "NEFT/XX91791",      forMonth: "April 2026" },
  { id: "P0393", date: "2026-04-01", residentId: "R035", name: "Sai Charan",     amount: 16500, method: "UPI",          ref: "UPI/426091881",     forMonth: "April 2026" },
];

// Feedback / complaints
const FEEDBACK = [
  { id: "F001", residentId: "R009", name: "Yashwanth Goud", room: "104", category: "Maintenance", subject: "Geyser not working in 1st floor washroom",  date: "2026-04-07", priority: "high",   status: "open",        message: "Cold water from past 2 days. Many of us are affected.", replies: 0 },
  { id: "F002", residentId: "R015", name: "Sandeep Yadav",  room: "202", category: "Food",        subject: "Dinner quality dropped this week",          date: "2026-04-06", priority: "medium", status: "in_progress", message: "Sambar is too watery. Was much better last month.",     replies: 2 },
  { id: "F003", residentId: "R028", name: "Goutham Sai",    room: "303", category: "Wifi",        subject: "Wifi disconnects every evening 7-9 PM",     date: "2026-04-05", priority: "high",   status: "in_progress", message: "Affecting my online classes. Please escalate to ACT.",  replies: 1 },
  { id: "F004", residentId: "R001", name: "Rohit Reddy",    room: "101", category: "Cleaning",    subject: "Common area cleaning irregular",            date: "2026-04-04", priority: "medium", status: "resolved",    message: "House-keeping skipped Wednesday.",                       replies: 3 },
  { id: "F005", residentId: "R033", name: "Vinod Reddy",    room: "305", category: "Suggestion",  subject: "Can we install a water purifier on each floor?", date: "2026-04-03", priority: "low",  status: "open",       message: "Would reduce trips to the mess.",                        replies: 0 },
  { id: "F006", residentId: "R006", name: "Praveen Nallamothu", room: "103", category: "Roommate",   subject: "Late-night noise from new roommate",   date: "2026-04-02", priority: "medium", status: "resolved",    message: "Spoken with everyone, settled now.",                     replies: 4 },
  { id: "F007", residentId: "R020", name: "Tarun Kumar",    room: "204", category: "Maintenance", subject: "Leaky tap in our room",                     date: "2026-04-01", priority: "low",    status: "resolved",    message: "Fixed by plumber on Apr 2.",                             replies: 2 },
];

// Pending reminders to send (mock outbox)
const PENDING_REMINDERS = [
  { residentId: "R004", name: "Arjun Pillai",     room: "103", dues: 9000,  daysLate: 8,  channels: ["WhatsApp", "SMS"],            type: "due" },
  { residentId: "R006", name: "Praveen Nallamothu", room: "103", dues: 18000, daysLate: 38, channels: ["WhatsApp", "SMS", "Call"],   type: "overdue" },
  { residentId: "R010", name: "Naveen Chandra",   room: "104", dues: 7500,  daysLate: 8,  channels: ["WhatsApp"],                   type: "due" },
  { residentId: "R015", name: "Sandeep Yadav",    room: "202", dues: 11500, daysLate: 8,  channels: ["WhatsApp", "Email"],          type: "due" },
  { residentId: "R023", name: "Pradeep Goud",     room: "205", dues: 23000, daysLate: 38, channels: ["WhatsApp", "SMS", "Call"],    type: "overdue" },
  { residentId: "R028", name: "Goutham Sai",      room: "303", dues: 9000,  daysLate: 8,  channels: ["WhatsApp", "SMS"],            type: "due" },
  { residentId: "R038", name: "Mohit Reddy",      room: "403", dues: 9000,  daysLate: 8,  channels: ["WhatsApp"],                   type: "due" },
];

// Activity feed
const ACTIVITY = [
  { id: "A1", time: "2 min ago",   type: "payment",     text: "Rakesh Varma paid ₹7,500 (April rent) via UPI",         icon: "₹" },
  { id: "A2", time: "1 hr ago",    type: "feedback",    text: "Yashwanth Goud raised: Geyser not working — High",      icon: "!" },
  { id: "A3", time: "3 hr ago",    type: "payment",     text: "Yashwanth Goud paid ₹4,000 (partial) via Cash",         icon: "₹" },
  { id: "A4", time: "Yesterday",   type: "vacate",      text: "Karthik Vemula gave 30-day notice — vacating May 15",   icon: "→" },
  { id: "A5", time: "Yesterday",   type: "reservation", text: "New reservation: Aditya Verma, 2-share, joining May 10",icon: "+" },
  { id: "A6", time: "2 days ago",  type: "reminder",    text: "WhatsApp reminders sent to 7 residents",                icon: "✉" },
  { id: "A7", time: "3 days ago",  type: "payment",     text: "Vinod Reddy paid ₹11,500 via Bank Transfer",            icon: "₹" },
];

Object.assign(window, {
  PROPERTY, SHARING_TYPES, STATUS, RESIDENTS, ROOM_MAP, RESERVATIONS, VACATING,
  PAYMENTS, FEEDBACK, PENDING_REMINDERS, ACTIVITY,
});
