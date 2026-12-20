const translations = {
en:{
navHome:"Home",navAbout:"About",navSkills:"Skills",navJourney:"Journey",navProjects:"Projects",navContact:"Contact",
heroEyebrow:"PORTFOLIO · BIOMEDICAL ENGINEERING",heroRole:"Second-year Biomedical Engineering student",heroIntro:"At the intersection of computing, embedded systems and healthcare technologies.",downloadCV:"Download my CV",discoverProjects:"Explore my projects ↗",available:"Portfolio 2026",chipHealth:"Health tech",scroll:"SCROLL TO EXPLORE",
aboutEyebrow:"WHO AM I?",aboutTitle:"Technology<br><em>in service of life.</em>",aboutText:"I am a second-year Biomedical Engineering student at UM6SS, interested in technologies that help improve healthcare and the hospital environment. My background in computer science and embedded systems has allowed me to explore software development, electronics, control systems and signal processing. Through internships and academic projects, I am building a multidisciplinary approach to biomedical engineering and aim to deepen my practical experience.",factInternships:"Internships",factProjects:"Academic projects",factFields:"Complementary fields",aboutNote:"Interests: medical devices · instrumentation · signal processing · intelligent systems.",
skillsEyebrow:"KNOW-HOW",skillsTitle:"Technical <em>skills.</em>",skillsAside:"Tools and knowledge applied in my practical work, internships and projects.",
skill1:"Programming",skill1task:"Develop programs and applications to meet functional requirements.",skill2:"Web development",skill2task:"Structure and style web pages; add simple interactions with JavaScript.",skill3:"Databases",skill3task:"Design and query a relational database.",skill4:"Embedded systems",skill4task:"Program and simulate embedded electronic systems.",skill5:"Simulation & engineering",skill5task:"Model, simulate and analyse system behaviour.",skill6:"Networks & tools",skill6task:"Configure network topologies and use development environments.",skill7:"Office tools",skill7task:"Organise data, create documents and prepare presentations.",skill8:"Collaboration & versioning",skill8task:"Use basic version control and share a project.",skillsFootnote:"No proficiency percentages are displayed: skills are described through tasks and tools used in projects.",
journeyEyebrow:"MY JOURNEY",journeyTitle:"Learn, <em>experiment.</em>",journeyAside:"An education at the crossroads of computer science and biomedical sciences.",education:"Education",experience:"Experience",currentStudy:"In progress — second year",recentInternship:"Introductory internship · 1st engineering year",hospitalMission:"Observation and discovery of biomedical equipment and the hospital environment.",greenMission:"Development of a web application for managing medical appointments.",arefodMission:"Data management and Excel tasks.",
projectsEyebrow:"SELECTED WORK",projectsTitle:"Academic <em>projects.</em>",projectsAside:"Projects illustrating my learning and interest in technologies useful in everyday life and healthcare.",pTypeSoftware:"SOFTWARE DEVELOPMENT · DUT",pTypeWeb:"WEB DEVELOPMENT · DUT FINAL PROJECT",pTypeEmbedded:"EMBEDDED SYSTEMS · BACHELOR",pTypeBiomedical:"BIOMEDICAL ENGINEERING · ENGINEERING CYCLE",pTypeEnergy:"ENERGY · ENGINEERING CYCLE",
p1title:"Library management",p1desc:"Desktop application developed with Java Swing to organise library management.",p1obj:"Make it easier to manage a library's resources.",p1con:"Designed and developed a desktop application.",p1res:"Management application developed as part of the programme.",
p2title:"Human resources management",p2desc:"Django web application to manage employees, departments, attendance, leave and recruitment.",p2obj:"Centralise key HR management operations.",p2con:"Contributed to the design and development of the final-year application.",p2res:"HR web application developed as the final-year project.",
p3title:"RFID attendance management",p3desc:"Attendance management system based on RFID identification.",p3obj:"Explore an identification and attendance-recording solution.",p3con:"Designed and simulated the system as part of the degree.",p3res:"Academic prototype/simulation of an attendance system.",
p4title:"Traffic light management",p4desc:"Traffic light control system developed around Arduino boards.",p4obj:"Reproduce the control logic of a road intersection.",p4con:"Programmed and simulated traffic light operation.",p4res:"Traffic light system simulated as part of the programme.",
p5title:"Nurse call priority system",p5desc:"Design and simulation of a nurse call system with priority management.",p5obj:"Study a device for managing calls and their priority.",p5con:"Designed the logic and simulated the system.",p5res:"Academic simulation of a nurse call priority system.",
p6title:"PPG signal analysis",p6desc:"Study of a photoplethysmographic signal to determine cardiovascular parameters.",p6obj:"Explore the cardiovascular information carried by the PPG signal.",p6con:"Analysed and studied the signal as part of a signal-processing project.",p6res:"Academic study focused on extracting cardiovascular parameters.",
p7title:"School photovoltaic lighting",p7desc:"Sizing of a lighting system powered by photovoltaic panels.",p7obj:"Size a photovoltaic installation dedicated to the institution's lighting.",p7con:"Studied energy requirements and sized the system.",p7res:"Proposed sizing for the lighting power supply.",
p8title:"Neonatal incubator temperature control",p8desc:"Modelling and simulation of a thermal regulation system for a neonatal incubator.",p8obj:"Study temperature regulation in a neonatal incubator.",p8con:"Modelled and simulated the control system.",p8res:"Simulated temperature-control model.",
details:"View details",objective:"Objective:",contribution:"Contribution:",tools:"Tools:",result:"Result:",
contactEyebrow:"LET'S CONNECT",contactTitle:"A project or an opportunity?<br><em>Let's talk.</em>",contactText:"I am open to conversations about biomedical engineering, healthcare technologies and internship opportunities.",placeholderNotice:"Temporary email address: replace it with your professional email before publishing.",socialNotice:"Replace the generic links with your personal profiles.",formName:"Name",formEmail:"Email",formMessage:"Message",send:"Send message ↗",formHint:"The form opens your email application to send the message.",footerText:"Made with curiosity and passion.",backTop:"Back to top ↑"
},
fr:{}
};
const frDefaults = {};
document.querySelectorAll("[data-i18n]").forEach(el=>{frDefaults[el.dataset.i18n]=el.innerHTML;});
translations.fr=frDefaults;
let currentLang="fr";
const langBtn=document.getElementById("langToggle");
langBtn.addEventListener("click",()=>{
 currentLang=currentLang==="fr"?"en":"fr";
 document.documentElement.lang=currentLang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[currentLang][key])el.innerHTML=translations[currentLang][key];});
 langBtn.textContent=currentLang==="fr"?"EN":"FR";
});
const themeBtn=document.getElementById("themeToggle");
themeBtn.addEventListener("click",()=>{
 const dark=document.documentElement.getAttribute("data-theme")!=="dark";
 document.documentElement.setAttribute("data-theme",dark?"dark":"light");
 themeBtn.textContent=dark?"☀":"☾";
 themeBtn.setAttribute("aria-label",dark?"Activer le mode clair":"Activer le mode sombre");
});
const menuToggle=document.getElementById("menuToggle"), navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
document.getElementById("year").textContent=new Date().getFullYear();
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;document.getElementById("progress").style.width=(max>0?scrollY/max*100:0)+"%";});
const revealEls=document.querySelectorAll(".skill-card,.timeline-item,.project-card,.section-heading,.about-content");
revealEls.forEach(el=>el.classList.add("reveal"));
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.12});revealEls.forEach(el=>observer.observe(el));}else{revealEls.forEach(el=>el.classList.add("visible"));}
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("name").value.trim(),email=document.getElementById("email").value.trim(),message=document.getElementById("message").value.trim();
 const subject=encodeURIComponent("Message depuis le portfolio — "+name);
 const body=encodeURIComponent("Nom : "+name+"\nE-mail : "+email+"\n\n"+message);
 document.getElementById("formStatus").textContent=currentLang==="fr"?"Ouverture de votre application e-mail…":"Opening your email application…";
 window.location.href="mailto:ounbarkfatima@gmail.com?subject="+subject+"&body="+body;
});
