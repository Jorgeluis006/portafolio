const esContent = {
  name: "JORGE ESCOBAR",
  role: "Jr Programador",
  birth: "06/02/2004 Fecha de nacimiento",
  linkedin: "LinkedIn",
  github: "GitHub",
  email: "gitjorgeluis@gmail.com",
  location: "Colombia/Bogotá",
  bio_title: "BIO",
  bio: "Desarrollador con 1 año de experiencia en desarrollo de software con dominio en diferentes tecnologías. Soy joven, proactivo, con muchas ganas de aprender y afrontar nuevos retos que me desafíen. Uno de mis hobbies es la tecnología, jugar videojuegos y deportes.",
  exp_title: "EXPERIENCIA",
  exp_type1: "Trabajador Independiente",
  exp_loc1: "Bogotá, Colombia",
  exp_desc1: "En mi experiencia como trabajador independiente he realizado proyectos de páginas web en áreas como Front end y Back end utilizando diferentes herramientas y habilidades que he adquirido trabajando.",
  exp_type2: "Trabajo en equipo",
  exp_loc2: "Bogotá, Colombia / Argentina",
  exp_desc2: "En la universidad Digital House creé páginas usando Scrum, combinando Front end, Back end y Testing. Participé en sprints, colaborando y cumpliendo objetivos.",
  exp_list: [
    "Desarrollo web",
    "Capacidad de análisis",
    "Diseño web adaptable",
    "Metodologías ágiles",
    "Figma, JavaScript, Git",
    "Desarrollo front end",
    "CSS, HTML"
  ],
  edu_title: "EDUCACIÓN",
  edu_place: "Digital house Argentina/Colombia",
  edu_loc: "Bogotá, Colombia / Buenos Aires, Argentina",
  edu_list: [
   " Professional Developer tech developer Full stack por Digital House.",
    "Centro Colombo Americano Bogotá: Inglés A1, A2, B1",
    "Servicio Nacional de Aprendizaje (SENA): Programación C++"
  ],
  skills_title: "SKILLS",
  soft_title: "SOFT-SKILLS",
  soft_list: [
    "Resolución de problemas",
    "Autodidacta",
    "Trabajo en equipo",
    "Multitarea"
  ],
  cert_title: "CERTIFICACIÓN",
  cert_desc: " Professional Developer tech developer Full stack por Digital House.",
  lang_title: "IDIOMAS",
  spanish: "Español <span class='dots native'></span> Nativo",
  english: "Inglés <span class='dots inter'></span> Intermedio"
};

const enContent = {
  name: "JORGE ESCOBAR",
  role: "Jr Programmer",
  birth: "06/02/2004 Date of Birth",
  linkedin: "LinkedIn",
  github: "GitHub",
  email: "gitjorgeluis@gmail.com",
  location: "Colombia/Bogotá",
  bio_title: "BIO",
  bio: "Developer with 1 year of experience in software development, proficient in different technologies. I'm young, proactive, eager to learn and face new challenges. My hobbies include technology, playing video games and sports.",
  exp_title: "EXPERIENCE",
  exp_type1: "Independent Worker",
  exp_loc1: "Bogotá, Colombia",
  exp_desc1: "As an independent worker, I have developed web projects in areas such as Front end and Back end, using different tools and skills acquired through work.",
  exp_type2: "Team Work",
  exp_loc2: "Bogotá, Colombia / Argentina",
  exp_desc2: "At Digital House university, I created web pages using Scrum, combining Front end, Back end and Testing. I participated in sprints, collaborating and achieving goals.",
  exp_list: [
    "Web development",
    "Analytical skills",
    "Responsive design",
    "Agile methodologies",
    "Figma, JavaScript, Git",
    "Front end development",
    "CSS, HTML"
  ],
  edu_title: "EDUCATION",
  edu_place: "Digital house Argentina/Colombia",
  edu_loc: "Bogotá, Colombia / Buenos Aires, Argentina",
  edu_list: ["Certified tech developer Full stack by Digital House.",
    "Centro Colombo Americano Bogotá: English A1, A2, B1",
    "Servicio Nacional de Aprendizaje (SENA): C++ Programming"
  ],
  skills_title: "SKILLS",
  soft_title: "SOFT-SKILLS",
  soft_list: [
    "Problem solving",
    "Self-taught",
    "Teamwork",
    "Multitasking"
  ],
  cert_title: "CERTIFICATION",
  cert_desc: "Certified tech developer Full stack by Digital House.",
  lang_title: "LANGUAGES",
  spanish: "Spanish <span class='dots native'></span> Native",
  english: "English <span class='dots inter'></span> Intermediate"
};

function setLanguage(content) {
  document.getElementById('name').textContent = content.name;
  document.getElementById('role').textContent = content.role;
  document.getElementById('birth').textContent = content.birth;
  document.getElementById('linkedin').textContent = content.linkedin;
  document.getElementById('github').textContent = content.github;
  document.getElementById('email').textContent = content.email;
  document.getElementById('location').textContent = content.location;
  document.getElementById('bio-title').textContent = content.bio_title;
  document.getElementById('bio').textContent = content.bio;
  document.getElementById('exp-title').textContent = content.exp_title;
  document.getElementById('exp-type1').textContent = content.exp_type1;
  document.getElementById('exp-loc1').textContent = content.exp_loc1;
  document.getElementById('exp-desc1').textContent = content.exp_desc1;
  document.getElementById('exp-type2').textContent = content.exp_type2;
  document.getElementById('exp-loc2').textContent = content.exp_loc2;
  document.getElementById('exp-desc2').textContent = content.exp_desc2;
  document.getElementById('exp-title').textContent = content.exp_title;
  document.getElementById('exp-title').textContent = content.exp_title;
  document.getElementById('exp-title').textContent = content.exp_title;


  const expList = document.getElementById('exp-list');
  expList.innerHTML = '';
  content.exp_list.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    expList.appendChild(li);
  });

  document.getElementById('edu-title').textContent = content.edu_title;
  document.getElementById('edu-place').textContent = content.edu_place;
  document.getElementById('edu-loc').textContent = content.edu_loc;
  const eduList = document.getElementById('edu-list');
  eduList.innerHTML = '';
  content.edu_list.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    eduList.appendChild(li);
  });

  document.getElementById('skills-title').textContent = content.skills_title;
  document.getElementById('soft-title').textContent = content.soft_title;
  const softList = document.getElementById('soft-list');
  softList.innerHTML = '';
  content.soft_list.forEach(item => {
    const span = document.createElement('span');
    span.textContent = item;
    softList.appendChild(span);
  });

  document.getElementById('cert-title').textContent = content.cert_title;
  document.getElementById('cert-desc').textContent = content.cert_desc;
  document.getElementById('lang-title').textContent = content.lang_title;
  document.getElementById('spanish').innerHTML = content.spanish;
  document.getElementById('english').innerHTML = content.english;
}

document.getElementById('es-btn').onclick = function () {
  setLanguage(esContent);
  this.classList.add('active');
  document.getElementById('en-btn').classList.remove('active');
  document.documentElement.lang = 'es';
};
document.getElementById('en-btn').onclick = function () {
  setLanguage(enContent);
  this.classList.add('active');
  document.getElementById('es-btn').classList.remove('active');
  document.documentElement.lang = 'en';
};


setLanguage(esContent);