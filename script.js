/**
 * Advanced Student Learning - Quiz Platform Logic
 */

const DATA = {
  frontend: {
    id: 'frontend',
    name: 'Frontend Development',
    description: 'Master HTML, CSS, and modern JavaScript frameworks.',
    questions: [
      {
        id: 1,
        text: 'What does CSS stand for?',
        options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
        correctAnswer: 'Cascading Style Sheets',
        recommendation: { title: 'CSS Basics Tutorial', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps' }
      },
      {
        id: 2,
        text: 'Which HTML tag is used to define an internal style sheet?',
        options: ['<script>', '<css>', '<style>', '<link>'],
        correctAnswer: '<style>',
        recommendation: { title: 'HTML Structure Guide', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML' }
      },
      {
        id: 3,
        text: 'Which property is used to change the background color?',
        options: ['color', 'bgcolor', 'background-color', 'background'],
        correctAnswer: 'background-color',
        recommendation: { title: 'CSS Colors and Backgrounds', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' }
      },
      {
        id: 4,
        text: 'How do you select an element with id "demo"?',
        options: ['.demo', '#demo', 'demo', '*demo'],
        correctAnswer: '#demo',
        recommendation: { title: 'CSS Selectors Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors' }
      },
      {
        id: 5,
        text: 'Which HTML attribute is used to define inline styles?',
        options: ['class', 'styles', 'font', 'style'],
        correctAnswer: 'style',
        recommendation: { title: 'HTML Global Attributes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/style' }
      },
      {
        id: 6,
        text: 'Which is the correct HTML element for the largest heading?',
        options: ['<heading>', '<h6>', '<h1>', '<head>'],
        correctAnswer: '<h1>',
        recommendation: { title: 'HTML Headings', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements' }
      },
      {
        id: 7,
        text: 'What is the correct HTML for creating a hyperlink?',
        options: ['<a>http://google.com</a>', '<a href="http://google.com">Google</a>', '<a name="http://google.com">Google</a>', '<link href="http://google.com">Google</link>'],
        correctAnswer: '<a href="http://google.com">Google</a>',
        recommendation: { title: 'HTML Links', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks' }
      },
      {
        id: 8,
        text: 'How can you make a numbered list?',
        options: ['<ul>', '<list>', '<ol>', '<dl>'],
        correctAnswer: '<ol>',
        recommendation: { title: 'HTML Lists', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Advanced_text_formatting#lists' }
      },
      {
        id: 9,
        text: 'Which property is used to change the font of an element?',
        options: ['font-style', 'font-weight', 'font-family', 'font-size'],
        correctAnswer: 'font-family',
        recommendation: { title: 'CSS Fonts', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-family' }
      },
      {
        id: 10,
        text: 'How do you make the text bold?',
        options: ['font:bold', 'font-weight:bold', 'style:bold', 'text-decoration:bold'],
        correctAnswer: 'font-weight:bold',
        recommendation: { title: 'CSS Text Styling', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight' }
      }
    ]
  },
  backend: {
    id: 'backend',
    name: 'Backend Development',
    description: 'Server-side logic, databases, and API design.',
    questions: [
      {
        id: 1,
        text: 'Which of the following is a NoSQL database?',
        options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
        correctAnswer: 'MongoDB',
        recommendation: { title: 'Introduction to Databases', url: 'https://www.mongodb.com/nosql-explained' }
      },
      {
        id: 2,
        text: 'What does API stand for?',
        options: ['Application Programming Interface', 'Automated Program Integration', 'Advanced Protocol Interaction', 'Applied Process Interface'],
        correctAnswer: 'Application Programming Interface',
        recommendation: { title: 'REST API Fundamentals', url: 'https://restfulapi.net/' }
      },
      {
        id: 3,
        text: 'Which HTTP method is used to create a new resource?',
        options: ['GET', 'PUT', 'POST', 'DELETE'],
        correctAnswer: 'POST',
        recommendation: { title: 'HTTP Methods', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods' }
      },
      {
        id: 4,
        text: 'What does SQL stand for?',
        options: ['Strong Question Language', 'Structured Query Language', 'Stylish Question Language', 'Structured Query Layout'],
        correctAnswer: 'Structured Query Language',
        recommendation: { title: 'SQL Basics', url: 'https://www.w3schools.com/sql/sql_intro.asp' }
      },
      {
        id: 5,
        text: 'Which of these is a popular JavaScript runtime for servers?',
        options: ['React', 'Angular', 'Node.js', 'Vue.js'],
        correctAnswer: 'Node.js',
        recommendation: { title: 'Node.js Introduction', url: 'https://nodejs.dev/en/learn/' }
      },
      {
        id: 6,
        text: 'What is the purpose of a "JOIN" clause in SQL?',
        options: ['To delete data', 'To combine rows from two or more tables', 'To create a new table', 'To update existing records'],
        correctAnswer: 'To combine rows from two or more tables',
        recommendation: { title: 'SQL Joins', url: 'https://www.w3schools.com/sql/sql_join.asp' }
      },
      {
        id: 7,
        text: 'What does "CRUD" stand for in database operations?',
        options: ['Create, Read, Update, Delete', 'Create, Run, Update, Deploy', 'Copy, Read, Upload, Delete', 'Create, Read, Upload, Delete'],
        correctAnswer: 'Create, Read, Update, Delete',
        recommendation: { title: 'Database Operations (CRUD)', url: 'https://www.codecademy.com/articles/what-is-crud' }
      },
      {
        id: 8,
        text: 'Which HTTP status code represents "Not Found"?',
        options: ['200', '404', '500', '403'],
        correctAnswer: '404',
        recommendation: { title: 'HTTP Status Codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status' }
      },
      {
        id: 9,
        text: 'What is "Middleware" in the context of a web server?',
        options: ['A type of database', 'Functions that have access to the request and response objects', 'A frontend framework', 'A hardware component'],
        correctAnswer: 'Functions that have access to the request and response objects',
        recommendation: { title: 'Express Middleware', url: 'https://expressjs.com/en/guide/using-middleware.html' }
      },
      {
        id: 10,
        text: 'Which format is most commonly used for data exchange in modern APIs?',
        options: ['XML', 'CSV', 'JSON', 'HTML'],
        correctAnswer: 'JSON',
        recommendation: { title: 'JSON Introduction', url: 'https://www.json.org/json-en.html' }
      }
    ]
  },
  mobile: {
    id: 'mobile',
    name: 'Mobile Development',
    description: 'Build apps for iOS and Android platforms.',
    questions: [
      {
        id: 1,
        text: 'Which language is primarily used for iOS development?',
        options: ['Java', 'Kotlin', 'Swift', 'C#'],
        correctAnswer: 'Swift',
        recommendation: { title: 'Swift Programming Guide', url: 'https://developer.apple.com/swift/' }
      },
      {
        id: 2,
        text: 'What is React Native?',
        options: ['A database', 'A framework for building native apps using React', 'A mobile operating system', 'A cloud service'],
        correctAnswer: 'A framework for building native apps using React',
        recommendation: { title: 'React Native Getting Started', url: 'https://reactnative.dev/docs/getting-started' }
      },
      {
        id: 3,
        text: 'Which language is officially recommended by Google for Android development?',
        options: ['Java', 'Kotlin', 'C++', 'Python'],
        correctAnswer: 'Kotlin',
        recommendation: { title: 'Kotlin for Android', url: 'https://developer.android.com/kotlin' }
      },
      {
        id: 4,
        text: 'What is "Flutter"?',
        options: ['A mobile game', 'A UI toolkit for building natively compiled applications', 'A social media app', 'A database engine'],
        correctAnswer: 'A UI toolkit for building natively compiled applications',
        recommendation: { title: 'Flutter Introduction', url: 'https://docs.flutter.dev/get-started/learn/overview' }
      },
      {
        id: 5,
        text: 'What is the official "App Store" for Android devices?',
        options: ['Apple App Store', 'Amazon Appstore', 'Google Play Store', 'Microsoft Store'],
        correctAnswer: 'Google Play Store',
        recommendation: { title: 'Android Ecosystem', url: 'https://www.android.com/' }
      },
      {
        id: 6,
        text: 'Which component in React Native is used to display text?',
        options: ['<Paragraph>', '<Label>', '<Text>', '<span>'],
        correctAnswer: '<Text>',
        recommendation: { title: 'React Native Components', url: 'https://reactnative.dev/docs/text' }
      },
      {
        id: 7,
        text: 'What is "Expo" in the context of React Native?',
        options: ['A database', 'A set of tools and services built around React Native', 'A mobile device', 'A programming language'],
        correctAnswer: 'A set of tools and services built around React Native',
        recommendation: { title: 'Expo Guide', url: 'https://docs.expo.dev/' }
      },
      {
        id: 8,
        text: 'Which tool is used to build and run iOS apps on a Mac?',
        options: ['Android Studio', 'Xcode', 'Visual Studio', 'Eclipse'],
        correctAnswer: 'Xcode',
        recommendation: { title: 'Xcode Basics', url: 'https://developer.apple.com/xcode/' }
      },
      {
        id: 9,
        text: 'What is "Hot Reloading"?',
        options: ['Restarting the phone', 'Injecting updated files into the runtime while keeping app state', 'Charging the battery', 'Updating the OS'],
        correctAnswer: 'Injecting updated files into the runtime while keeping app state',
        recommendation: { title: 'Mobile Dev Tools', url: 'https://reactnative.dev/docs/fast-refresh' }
      },
      {
        id: 10,
        text: 'Which company developed the Android operating system?',
        options: ['Apple', 'Microsoft', 'Google', 'Samsung'],
        correctAnswer: 'Google',
        recommendation: { title: 'Android History', url: 'https://en.wikipedia.org/wiki/Android_(operating_system)' }
      }
    ]
  },
  datascience: {
    id: 'datascience',
    name: 'Data Science',
    description: 'Analyze data, build models, and visualize insights.',
    questions: [
      {
        id: 1,
        text: 'Which Python library is most commonly used for data manipulation?',
        options: ['Django', 'Pandas', 'Flask', 'Requests'],
        correctAnswer: 'Pandas',
        recommendation: { title: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/' }
      },
      {
        id: 2,
        text: 'What is supervised learning?',
        options: ['Learning without labels', 'Learning with labeled data', 'Learning through trial and error', 'Learning from raw text'],
        correctAnswer: 'Learning with labeled data',
        recommendation: { title: 'Machine Learning Basics', url: 'https://www.coursera.org/articles/what-is-machine-learning' }
      },
      {
        id: 3,
        text: 'Which library is used for data visualization in Python?',
        options: ['NumPy', 'Matplotlib', 'Requests', 'BeautifulSoup'],
        correctAnswer: 'Matplotlib',
        recommendation: { title: 'Data Visualization', url: 'https://matplotlib.org/stable/index.html' }
      },
      {
        id: 4,
        text: 'What does "CSV" stand for?',
        options: ['Comma-Separated Values', 'Computer Style Values', 'Common Serial Variable', 'Central System Value'],
        correctAnswer: 'Comma-Separated Values',
        recommendation: { title: 'Data Formats', url: 'https://en.wikipedia.org/wiki/Comma-separated_values' }
      },
      {
        id: 5,
        text: 'What is "NumPy" primarily used for?',
        options: ['Web development', 'Numerical computing and array operations', 'Database management', 'Graphic design'],
        correctAnswer: 'Numerical computing and array operations',
        recommendation: { title: 'NumPy Guide', url: 'https://numpy.org/doc/stable/user/absolute_beginners.html' }
      },
      {
        id: 6,
        text: 'Which algorithm is commonly used for classification tasks?',
        options: ['Linear Regression', 'Logistic Regression', 'K-Means Clustering', 'Principal Component Analysis'],
        correctAnswer: 'Logistic Regression',
        recommendation: { title: 'ML Algorithms', url: 'https://scikit-learn.org/stable/supervised_learning.html' }
      },
      {
        id: 7,
        text: 'What is "Overfitting" in machine learning?',
        options: ['Model is too simple', 'Model learns noise in the training data too well', 'Model has no data', 'Model is too fast'],
        correctAnswer: 'Model learns noise in the training data too well',
        recommendation: { title: 'Model Evaluation', url: 'https://machinelearningmastery.com/overfitting-and-underfitting-with-machine-learning-algorithms/' }
      },
      {
        id: 8,
        text: 'What is the main purpose of "Scikit-learn"?',
        options: ['Web scraping', 'Machine learning library for Python', 'Game development', 'Network security'],
        correctAnswer: 'Machine learning library for Python',
        recommendation: { title: 'Scikit-learn Intro', url: 'https://scikit-learn.org/stable/getting_started.html' }
      },
      {
        id: 9,
        text: 'What is a "Jupyter Notebook"?',
        options: ['A physical notebook', 'An interactive computing environment', 'A type of computer', 'A text editor like Notepad'],
        correctAnswer: 'An interactive computing environment',
        recommendation: { title: 'Jupyter Notebooks', url: 'https://jupyter.org/' }
      },
      {
        id: 10,
        text: 'What is "Deep Learning" a subset of?',
        options: ['Data Science', 'Machine Learning', 'Artificial Intelligence', 'All of the above'],
        correctAnswer: 'All of the above',
        recommendation: { title: 'Deep Learning Intro', url: 'https://www.ibm.com/topics/deep-learning' }
      }
    ]
  },
  cybersecurity: {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    description: 'Protect systems, networks, and data from digital attacks.',
    questions: [
      {
        id: 1,
        text: 'What does VPN stand for?',
        options: ['Virtual Private Network', 'Verified Public Network', 'Variable Protocol Node', 'Visual Private Network'],
        correctAnswer: 'Virtual Private Network',
        recommendation: { title: 'VPN Security Guide', url: 'https://www.cisco.com/c/en/us/products/security/vpn-endpoint-security-clients/what-is-vpn.html' }
      },
      {
        id: 2,
        text: 'What is phishing?',
        options: ['A type of database query', 'A social engineering attack to steal data', 'A network optimization technique', 'A software debugging process'],
        correctAnswer: 'A social engineering attack to steal data',
        recommendation: { title: 'Phishing Awareness', url: 'https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/phishing' }
      },
      {
        id: 3,
        text: 'What is "Two-Factor Authentication" (2FA)?',
        options: ['Using two passwords', 'Adding an extra layer of security beyond just a password', 'Logging in twice', 'Using two different computers'],
        correctAnswer: 'Adding an extra layer of security beyond just a password',
        recommendation: { title: 'Authentication Basics', url: 'https://www.authy.com/what-is-2fa/' }
      },
      {
        id: 4,
        text: 'What does "HTTPS" stand for?',
        options: ['Hypertext Transfer Protocol Secure', 'High Tech Transfer Protocol System', 'Hypertext Transfer Process Standard', 'Hyperlink Transfer Protocol Secure'],
        correctAnswer: 'Hypertext Transfer Protocol Secure',
        recommendation: { title: 'Web Security', url: 'https://developer.mozilla.org/en-US/docs/Glossary/HTTPS' }
      },
      {
        id: 5,
        text: 'What is a "Firewall"?',
        options: ['A physical wall in a data center', 'A network security system that monitors and controls traffic', 'A type of virus', 'A high-speed internet cable'],
        correctAnswer: 'A network security system that monitors and controls traffic',
        recommendation: { title: 'Network Security', url: 'https://www.cisco.com/c/en/us/products/security/firewalls/what-is-a-firewall.html' }
      },
      {
        id: 6,
        text: 'What is "Malware"?',
        options: ['Hardware failure', 'Malicious software designed to cause damage', 'A type of computer mouse', 'A software update'],
        correctAnswer: 'Malicious software designed to cause damage',
        recommendation: { title: 'Malware Types', url: 'https://www.malwarebytes.com/malware' }
      },
      {
        id: 7,
        text: 'What is "Encryption"?',
        options: ['Deleting files', 'Converting data into a code to prevent unauthorized access', 'Compressing files', 'Backing up data'],
        correctAnswer: 'Converting data into a code to prevent unauthorized access',
        recommendation: { title: 'Cryptography', url: 'https://en.wikipedia.org/wiki/Encryption' }
      },
      {
        id: 8,
        text: 'What is a "Brute Force" attack?',
        options: ['Physically breaking a computer', 'Trial-and-error method to guess passwords', 'A type of network cable', 'A software bug'],
        correctAnswer: 'Trial-and-error method to guess passwords',
        recommendation: { title: 'Password Security', url: 'https://www.cloudflare.com/learning/security/threats/brute-force-attack/' }
      },
      {
        id: 9,
        text: 'What is the "Dark Web"?',
        options: ['The internet at night', 'Part of the internet not indexed by search engines and requiring special software', 'A website with a black background', 'A broken part of the internet'],
        correctAnswer: 'Part of the internet not indexed by search engines and requiring special software',
        recommendation: { title: 'Internet Privacy', url: 'https://www.kaspersky.com/resource-center/definitions/what-is-the-dark-web' }
      },
      {
        id: 10,
        text: 'What is "Social Engineering"?',
        options: ['Building social media apps', 'Manipulating people into giving up confidential info', 'Organizing a party', 'Studying sociology'],
        correctAnswer: 'Manipulating people into giving up confidential info',
        recommendation: { title: 'Human Security', url: 'https://www.cisa.gov/news-events/news/social-engineering-awareness' }
      }
    ]
  }
};

let state = {
  view: 'categories',
  selectedCategoryId: '',
  currentQuestionIndex: 0,
  answers: [],
  score: 0
};

function render() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  // Header
  const header = document.createElement('header');
  header.innerHTML = `
    <div class="header-content">
      <div class="logo" id="logo">
        <div class="logo-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
        </div>
        <span>Advanced Student Learning</span>
      </div>
    </div>
  `;
  app.appendChild(header);

  header.querySelector('#logo').addEventListener('click', () => {
    resetState();
    render();
  });

  const main = document.createElement('main');
  main.className = 'container';
  app.appendChild(main);

  if (state.view === 'categories') {
    renderCategories(main);
  } else if (state.view === 'quiz') {
    renderQuiz(main);
  } else if (state.view === 'results') {
    renderResults(main);
  }

  // Footer
  const footer = document.createElement('footer');
  footer.innerHTML = `
    <div class="footer-branding">
       <div style="display: flex; align-items: center; gap: 4px;">
         <div style="width: 24px; height: 24px; background: #1e293b; border-radius: 4px; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;">CQ</div>
         <span class="footer-text">Code Quest 3.0</span>
       </div>
       <div style="height: 16px; width: 1px; background: #cbd5e1;"></div>
       <span class="footer-text">AIMS College</span>
    </div>
    <p class="footer-text" style="opacity: 0.6;">
      Innovating digital platform to enhance student learning
    </p>
  `;
  app.appendChild(footer);
}

function renderCategories(container) {
  const section = document.createElement('section');
  section.style.display = 'flex';
  section.style.flexDirection = 'column';
  section.style.gap = '1.5rem';
  
  section.innerHTML = `
    <div>
      <h2 style="font-size: 1.875rem; font-weight: 700; margin: 0 0 0.5rem 0;">Choose a Category</h2>
      <p style="color: var(--text-muted); margin: 0;">Select a topic to test your knowledge and get personalized recommendations.</p>
    </div>
    <div class="grid grid-cols-1 grid-md-cols-3" id="category-grid"></div>
  `;
  container.appendChild(section);

  const grid = section.querySelector('#category-grid');
  Object.values(DATA).forEach(category => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.cursor = 'pointer';
    card.style.transition = 'all 0.2s';
    card.innerHTML = `
      <h3 style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.75rem 0;">${category.name}</h3>
      <p style="font-size: 0.875rem; color: var(--text-muted); line-height: 1.5; margin: 0 0 1rem 0;">${category.description}</p>
      <div style="color: var(--primary); font-weight: 600; font-size: 0.875rem; display: flex; align-items: center; gap: 4px;">
        Start Quiz <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </div>
    `;
    card.addEventListener('mouseenter', () => card.style.borderColor = '#93c5fd');
    card.addEventListener('mouseleave', () => card.style.borderColor = 'var(--border)');
    card.addEventListener('click', () => {
      state.view = 'quiz';
      state.selectedCategoryId = category.id;
      render();
    });
    grid.appendChild(card);
  });
}

function renderQuiz(container) {
  const category = DATA[state.selectedCategoryId];
  const question = category.questions[state.currentQuestionIndex];

  const section = document.createElement('section');
  section.style.maxWidth = '672px';
  section.style.margin = '0 auto';
  section.style.display = 'flex';
  section.style.flexDirection = 'column';
  section.style.gap = '1.5rem';

  section.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between;">
      <h2 style="font-size: 1.5rem; font-weight: 700; margin: 0;">${category.name} Quiz</h2>
      <span style="font-size: 0.875rem; font-weight: 500; color: var(--text-muted); background: #f1f5f9; padding: 0.25rem 0.75rem; border-radius: 9999px;">
        Question ${state.currentQuestionIndex + 1} of ${category.questions.length}
      </span>
    </div>
    <div class="card" style="padding: 2rem; display: flex; flex-direction: column; gap: 2rem;">
      <p style="font-size: 1.25rem; font-weight: 500; color: #334155; margin: 0;">${question.text}</p>
      <div class="grid grid-cols-1" id="options-container" style="gap: 0.75rem;"></div>
      <div style="padding-top: 1.5rem; border-top: 1px solid var(--border); display: flex; justify-content: flex-end;">
        <button id="next-btn" disabled class="btn btn-primary">
          ${state.currentQuestionIndex === category.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  `;
  container.appendChild(section);

  const optionsContainer = section.querySelector('#options-container');
  const nextBtn = section.querySelector('#next-btn');
  let selectedOption = null;

  question.options.forEach(option => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    
    const textSpan = document.createElement('span');
    textSpan.textContent = option;
    
    const radioOuter = document.createElement('div');
    radioOuter.style.width = '20px';
    radioOuter.style.height = '20px';
    radioOuter.style.borderRadius = '50%';
    radioOuter.style.border = '2px solid var(--border)';
    radioOuter.style.display = 'flex';
    radioOuter.style.alignItems = 'center';
    radioOuter.style.justifyContent = 'center';
    radioOuter.style.flexShrink = '0';
    
    const radioInner = document.createElement('div');
    radioInner.className = 'radio-inner';
    radioInner.style.width = '10px';
    radioInner.style.height = '10px';
    radioInner.style.borderRadius = '50%';
    radioInner.style.background = 'var(--primary)';
    radioInner.style.display = 'none';
    
    radioOuter.appendChild(radioInner);
    btn.appendChild(textSpan);
    btn.appendChild(radioOuter);

    btn.addEventListener('click', () => {
      optionsContainer.querySelectorAll('.option-btn').forEach(b => {
        b.classList.remove('selected');
        const inner = b.querySelector('.radio-inner');
        if (inner) inner.style.display = 'none';
      });
      btn.classList.add('selected');
      const currentInner = btn.querySelector('.radio-inner');
      if (currentInner) currentInner.style.display = 'block';
      selectedOption = option;
      nextBtn.disabled = false;
    });
    optionsContainer.appendChild(btn);
  });

  nextBtn.addEventListener('click', () => {
    const isCorrect = selectedOption === question.correctAnswer;
    state.answers.push({ questionId: question.id, selected: selectedOption, isCorrect });
    if (isCorrect) state.score++;

    if (state.currentQuestionIndex < category.questions.length - 1) {
      state.currentQuestionIndex++;
      render();
    } else {
      state.view = 'results';
      render();
    }
  });
}

function renderResults(container) {
  const category = DATA[state.selectedCategoryId];
  const wrongAnswers = state.answers.filter(a => !a.isCorrect);
  const scorePercentage = (state.score / category.questions.length) * 100;

  const section = document.createElement('section');
  section.style.maxWidth = '672px';
  section.style.margin = '0 auto';
  section.style.textAlign = 'center';
  section.style.display = 'flex';
  section.style.flexDirection = 'column';
  section.style.gap = '2rem';

  section.innerHTML = `
    <div class="card" style="padding: 2.5rem; display: flex; flex-direction: column; gap: 1.5rem;">
      <div style="width: 6rem; height: 6rem; background: #dbeafe; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto; color: var(--primary);">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
      </div>
      <div>
        <h2 style="font-size: 1.875rem; font-weight: 700; margin: 0 0 0.5rem 0;">Quiz Completed!</h2>
        <p style="color: var(--text-muted); margin: 0;">You scored <span style="color: var(--text); font-weight: 700;">${state.score}</span> out of <span style="color: var(--text); font-weight: 700;">${category.questions.length}</span></p>
      </div>
      <div style="width: 100%; background: #f1f5f9; height: 12px; border-radius: 9999px; overflow: hidden;">
        <div style="height: 100%; background: var(--primary); width: ${scorePercentage}%"></div>
      </div>
      <div style="padding-top: 1rem;">
        <button id="restart-btn" class="btn btn-primary" style="background: #0f172a;">
          Try Another Quiz
        </button>
      </div>
    </div>

    <div style="text-align: left; display: flex; flex-direction: column; gap: 1rem;">
      <h3 style="font-size: 1.25rem; font-weight: 700; margin: 0;">Recommended Resources</h3>
      <div id="recommendations-container" class="grid grid-cols-1" style="gap: 1rem;"></div>
    </div>
  `;
  container.appendChild(section);

  const recContainer = section.querySelector('#recommendations-container');
  
  if (wrongAnswers.length > 0) {
    wrongAnswers.forEach(answer => {
      const q = category.questions.find(item => item.id === answer.questionId);
      const card = document.createElement('a');
      card.href = q.recommendation.url;
      card.target = '_blank';
      card.className = 'card';
      card.style.textDecoration = 'none';
      card.style.color = 'inherit';
      card.style.display = 'flex';
      card.style.alignItems = 'center';
      card.style.justifyContent = 'space-between';
      card.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
          <div style="width: 2.5rem; height: 2.5rem; background: #fef2f2; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; color: #ef4444;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
          </div>
          <div>
            <p style="font-size: 0.75rem; font-weight: 700; color: #ef4444; text-transform: uppercase; margin: 0;">Improve your knowledge on</p>
            <h4 style="font-weight: 700; margin: 0;">${q.recommendation.title}</h4>
          </div>
        </div>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #cbd5e1;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      `;
      recContainer.appendChild(card);
    });
  } else {
    const success = document.createElement('div');
    success.style.background = '#f0fdf4';
    success.style.border = '1px solid #bbf7d0';
    success.style.padding = '1.5rem';
    success.style.borderRadius = '1rem';
    success.style.color = '#15803d';
    success.style.fontWeight = '500';
    success.textContent = 'Perfect score! You have mastered this category.';
    recContainer.appendChild(success);
  }

  // General Resources
  const general = [
    { title: 'MDN Web Docs', url: 'https://developer.mozilla.org', desc: 'Comprehensive documentation for web developers.' },
    { title: 'FreeCodeCamp', url: 'https://www.freecodecamp.org', desc: 'Learn to code for free with interactive lessons.' }
  ];

  general.forEach(res => {
    const card = document.createElement('a');
    card.href = res.url;
    card.target = '_blank';
    card.className = 'card';
    card.style.textDecoration = 'none';
    card.style.color = 'inherit';
    card.style.display = 'flex';
    card.style.alignItems = 'center';
    card.style.justifyContent = 'space-between';
    card.innerHTML = `
      <div style="display: flex; align-items: center; gap: 1rem;">
        <div style="width: 2.5rem; height: 2.5rem; background: #eff6ff; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; color: var(--primary);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a4 4 0 0 0-4-4H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a4 4 0 0 1 4-4h6z"/></svg>
        </div>
        <div>
          <h4 style="font-weight: 700; margin: 0;">${res.title}</h4>
          <p style="font-size: 0.875rem; color: var(--text-muted); margin: 0;">${res.desc}</p>
        </div>
      </div>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #cbd5e1;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
    `;
    recContainer.appendChild(card);
  });

  section.querySelector('#restart-btn').addEventListener('click', () => {
    resetState();
    render();
  });
}

function resetState() {
  state = { view: 'categories', selectedCategoryId: '', currentQuestionIndex: 0, answers: [], score: 0 };
}

document.addEventListener('DOMContentLoaded', render);
