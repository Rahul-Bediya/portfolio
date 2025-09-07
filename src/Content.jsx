
import { GrMail } from "react-icons/gr";
import { MdArrowForward, MdCall } from "react-icons/md";
import { BsInstagram } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";

import { TbSmartHome } from "react-icons/tb";
import { BiUser } from "react-icons/bi";
import { RiServiceLine, RiProjectorLine } from "react-icons/ri";
import { MdOutlinePermContactCalendar } from "react-icons/md";

export const content = {
  nav: [
    {
      link: "#home",
      icon: TbSmartHome,
    },
    {
      link: "#skills",
      icon: BiUser,
    },
   
    {
      link: "#projects",
      icon: RiProjectorLine,
    },
    {
      link: "#contact",
      icon: MdOutlinePermContactCalendar,
    },
  ],
  hero: {
    title: "WEB DEVELOPER",
    firstName: "RAHUL",
    LastName: "BEDIYA",
    btnText: "CV Download",
    image:"Hero.png",
    link:"RahulBediya-resume.pdf",

  
  },
  skills: {
    title: "Skills",
    subtitle: "MY TOP SKILLS",
    skills_content: [
     
      {
        name: "Java",
       
        logo:"java .png",
      },
     
      {
        name: "Html",
      
         logo: "html.png",
      },
      {
        name: "Tailwind css",
      
        logo: "talwind.png",
      },
      {
        name: "React js",
      
         logo:"react .png",
      },
      {
        name: "Node js",
     
        logo:" nodejs.png",
      },
      {
        name: "Python",
       
        logo: "python .png",
      },
    ],
    icon: MdArrowForward,
  },
 
  Projects: {
    title: "Projects",
    subtitle: "MY CREATION",
     image:"Hero.png",
    project_content: [
      {
        title: "StudyMate AI",
         image:"studymateai.jpg",
         link:"https://studymate-ai-one.vercel.app/",
         repo:"https://github.com/Rahul-Bediya/studymateAI"
        
      },
        {
        title: "Ai_Recipe_Sgenerator",
         image:"airecipe.jpg",
         link:"https://ai-recipe-generator-4ku6.vercel.app/",
         repo:"https://github.com/Rahul-Bediya/AI_Recipe_Generator"
        
      },
      {
        title: "Movei Website",
         image:"moveiweb.jpg",
         link:"https://reactmovierahulapp.netlify.app/",
         repo:"https://github.com/Rahul-Bediya"
        
      },
      {
        title: "Resturent menu App",
         image:"menuweb.jpg",
         link:"https://reactresturentmenu.netlify.app/",
         repo:"https://github.com/Rahul-Bediya"
      },
      {
        title: "Weather app",
         image:"weather.jpg",
         link:"https://reactjsweatheruivag.netlify.app/",
         repo:"https://github.com/Rahul-Bediya"
      },
      {
        title: "Waste_management-Web",
         image:"waste.jpg",
         link:"https://waste-management-web-app.netlify.app",
         repo:"https://github.com/Rahul-Bediya"
      },
      {
        title: "facbook-clone by HTML,CSS,JS",
         image:"facebook.png",
         link:"https://facbook-template-clone.netlify.app",
         repo:"https://github.com/Rahul-Bediya"
      },
      
    ],
  },

  Hireme: {
    title: "Hire Me",
    subtitle: "FOR YOUR PROJECTS",
    // image1: Hireme_person,
    // image2: Hireme_person2,
   // para: "In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document elying on mean",
    btnText: "Hire Me",
  },
  Contact: {
    title: "Contact Me",
    subtitle: "GET IN TOUCH",
    social_media: [
      {
        text: "rahulbediya84@gmail.com",
        icon: GrMail,
        link: "mailto:rahulbediya84@gmail.com",
      },
      {
        text: "+91 1234567890",
        icon: MdCall,
        link: "https://wa.me/1234567890",
      },
      {
        text: "rahulbediya",
        icon: BsLinkedin,
        link: "https://www.linkedin.com/in/rahul-bediya-7143a0239/",
      },
    ],
  },
  Footer: {
    text: "All © Copy Right Reserved 2022",
  },
};