/* ======================================================
   main.js — Full-Stack Portfolio Interactive JS
   ====================================================== */
'use strict';

/* ── Navigation ── */
(function initNav() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = document.querySelectorAll('.nav-link');

  /* scroll class */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    updateActiveLink();
  });

  /* hamburger */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  /* close on link click */
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* active link on scroll */
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.id;
      }
    });
    allLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
})();

/* ── Skill Bars (Intersection Observer) ── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-progress');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.dataset.width + '%';
        bar.style.width = width;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
})();

/* ── Counter Animation ── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur    = 1600;
      const step   = dur / target;
      let current  = 0;

      const tick = () => {
        current++;
        el.textContent = current;
        if (current < target) setTimeout(tick, step);
      };
      tick();
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ── Project Filtering ── */
(function initFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('.project-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const tags = (card.dataset.tags || '').split(' ');
        const show = filter === 'all' || tags.includes(filter);
        card.classList.toggle('hidden', !show);
        if (show) {
          card.style.animation = 'fade-in 0.4s ease';
        }
      });
    });
  });
})();

/* ── Auth Tabs ── */
(function initAuthTabs() {
  const tabs   = document.querySelectorAll('.auth-tab');
  const panels = document.querySelectorAll('.auth-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('panel-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ── API Explorer ── */
(function initApiExplorer() {
  const endpoints = {
    login: {
      method: 'POST', badge: 'post',
      path: '/api/auth/login',
      auth: false,
      description: 'Authenticate a user with email and password. Returns a JWT access token and refresh token on success.',
      requestBody: `{
  <span class="json-key">"email"</span>:    <span class="json-str">"user@example.com"</span>,
  <span class="json-key">"password"</span>: <span class="json-str">"P@ssw0rd123!"</span>
}`,
      response200: `{
  <span class="json-key">"token"</span>:        <span class="json-str">"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."</span>,
  <span class="json-key">"refreshToken"</span>: <span class="json-str">"dGhpcyBpcyBhIHJlZnJlc2ggdG9rZW4..."</span>,
  <span class="json-key">"expiresIn"</span>:    <span class="json-num">3600</span>,
  <span class="json-key">"user"</span>: {
    <span class="json-key">"id"</span>:    <span class="json-str">"usr_9x2a1bc"</span>,
    <span class="json-key">"email"</span>: <span class="json-str">"user@example.com"</span>,
    <span class="json-key">"role"</span>:  <span class="json-str">"Admin"</span>
  }
}`
    },
    register: {
      method: 'POST', badge: 'post',
      path: '/api/auth/register',
      auth: false,
      description: 'Register a new user account. Sends an email confirmation link on success.',
      requestBody: `{
  <span class="json-key">"name"</span>:            <span class="json-str">"John Doe"</span>,
  <span class="json-key">"email"</span>:           <span class="json-str">"john@example.com"</span>,
  <span class="json-key">"password"</span>:        <span class="json-str">"P@ssw0rd123!"</span>,
  <span class="json-key">"confirmPassword"</span>: <span class="json-str">"P@ssw0rd123!"</span>
}`,
      response200: `{
  <span class="json-key">"message"</span>: <span class="json-str">"Registration successful. Check your email."</span>,
  <span class="json-key">"userId"</span>:  <span class="json-str">"usr_3z9b7de"</span>
}`
    },
    refresh: {
      method: 'POST', badge: 'post',
      path: '/api/auth/refresh',
      auth: false,
      description: 'Exchange a valid refresh token for a new JWT access token. Old refresh token is invalidated.',
      requestBody: `{
  <span class="json-key">"refreshToken"</span>: <span class="json-str">"dGhpcyBpcyBhIHJlZnJlc2ggdG9rZW4..."</span>
}`,
      response200: `{
  <span class="json-key">"token"</span>:        <span class="json-str">"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."</span>,
  <span class="json-key">"refreshToken"</span>: <span class="json-str">"bmV3UmVmcmVzaFRva2Vu..."</span>,
  <span class="json-key">"expiresIn"</span>:    <span class="json-num">3600</span>
}`
    },
    getUsers: {
      method: 'GET', badge: 'get',
      path: '/api/users',
      auth: true,
      description: 'Retrieve a paginated list of all users. Requires Admin role. Supports search, filter, and pagination query params.',
      requestBody: null,
      response200: `{
  <span class="json-key">"data"</span>: [
    {
      <span class="json-key">"id"</span>:        <span class="json-str">"usr_9x2a1bc"</span>,
      <span class="json-key">"name"</span>:      <span class="json-str">"Alice Smith"</span>,
      <span class="json-key">"email"</span>:     <span class="json-str">"alice@example.com"</span>,
      <span class="json-key">"role"</span>:      <span class="json-str">"Admin"</span>,
      <span class="json-key">"createdAt"</span>: <span class="json-str">"2025-01-15T08:30:00Z"</span>
    }
  ],
  <span class="json-key">"page"</span>:       <span class="json-num">1</span>,
  <span class="json-key">"pageSize"</span>:   <span class="json-num">20</span>,
  <span class="json-key">"totalCount"</span>: <span class="json-num">142</span>
}`
    },
    getUserById: {
      method: 'GET', badge: 'get',
      path: '/api/users/{id}',
      auth: true,
      description: 'Retrieve a single user by their unique ID. Returns 404 if not found.',
      requestBody: null,
      response200: `{
  <span class="json-key">"id"</span>:        <span class="json-str">"usr_9x2a1bc"</span>,
  <span class="json-key">"name"</span>:      <span class="json-str">"Alice Smith"</span>,
  <span class="json-key">"email"</span>:     <span class="json-str">"alice@example.com"</span>,
  <span class="json-key">"role"</span>:      <span class="json-str">"Admin"</span>,
  <span class="json-key">"createdAt"</span>: <span class="json-str">"2025-01-15T08:30:00Z"</span>,
  <span class="json-key">"isActive"</span>:  <span class="json-bool">true</span>
}`
    },
    updateUser: {
      method: 'PUT', badge: 'put',
      path: '/api/users/{id}',
      auth: true,
      description: 'Update an existing user\'s profile information. Partial updates supported. Returns the updated resource.',
      requestBody: `{
  <span class="json-key">"name"</span>:  <span class="json-str">"Alice Johnson"</span>,
  <span class="json-key">"email"</span>: <span class="json-str">"alice.j@example.com"</span>
}`,
      response200: `{
  <span class="json-key">"id"</span>:        <span class="json-str">"usr_9x2a1bc"</span>,
  <span class="json-key">"name"</span>:      <span class="json-str">"Alice Johnson"</span>,
  <span class="json-key">"email"</span>:     <span class="json-str">"alice.j@example.com"</span>,
  <span class="json-key">"updatedAt"</span>: <span class="json-str">"2025-06-10T14:22:00Z"</span>
}`
    },
    deleteUser: {
      method: 'DELETE', badge: 'del',
      path: '/api/users/{id}',
      auth: true,
      description: 'Soft-delete a user account. The record is flagged as inactive but not permanently removed from the database.',
      requestBody: null,
      response200: `HTTP 204 No Content`
    },
    getProducts: {
      method: 'GET', badge: 'get',
      path: '/api/products',
      auth: false,
      description: 'Retrieve a paginated list of products. Supports filtering by category, price range, and text search.',
      requestBody: null,
      response200: `{
  <span class="json-key">"data"</span>: [
    {
      <span class="json-key">"id"</span>:         <span class="json-num">42</span>,
      <span class="json-key">"name"</span>:       <span class="json-str">"Wireless Keyboard"</span>,
      <span class="json-key">"price"</span>:      <span class="json-num">79.99</span>,
      <span class="json-key">"category"</span>:   <span class="json-str">"Electronics"</span>,
      <span class="json-key">"inStock"</span>:    <span class="json-bool">true</span>
    }
  ],
  <span class="json-key">"totalCount"</span>: <span class="json-num">208</span>
}`
    },
    createProduct: {
      method: 'POST', badge: 'post',
      path: '/api/products',
      auth: true,
      description: 'Create a new product listing. Requires Admin or Manager role. Validates all required fields before insertion.',
      requestBody: `{
  <span class="json-key">"name"</span>:       <span class="json-str">"Mechanical Keyboard"</span>,
  <span class="json-key">"price"</span>:      <span class="json-num">149.99</span>,
  <span class="json-key">"stock"</span>:      <span class="json-num">50</span>,
  <span class="json-key">"categoryId"</span>: <span class="json-num">3</span>,
  <span class="json-key">"description"</span>: <span class="json-str">"RGB backlit, 10-key less layout."</span>
}`,
      response200: `{
  <span class="json-key">"id"</span>:         <span class="json-num">209</span>,
  <span class="json-key">"name"</span>:       <span class="json-str">"Mechanical Keyboard"</span>,
  <span class="json-key">"price"</span>:      <span class="json-num">149.99</span>,
  <span class="json-key">"createdAt"</span>:  <span class="json-str">"2025-06-10T15:00:00Z"</span>
}`
    },
    updateProduct: {
      method: 'PUT', badge: 'put',
      path: '/api/products/{id}',
      auth: true,
      description: 'Update product details. Partial update supported. Validates that the product ID exists before updating.',
      requestBody: `{
  <span class="json-key">"price"</span>: <span class="json-num">134.99</span>,
  <span class="json-key">"stock"</span>: <span class="json-num">45</span>
}`,
      response200: `{
  <span class="json-key">"id"</span>:         <span class="json-num">209</span>,
  <span class="json-key">"price"</span>:      <span class="json-num">134.99</span>,
  <span class="json-key">"updatedAt"</span>:  <span class="json-str">"2025-06-11T09:30:00Z"</span>
}`
    },
    deleteProduct: {
      method: 'DELETE', badge: 'del',
      path: '/api/products/{id}',
      auth: true,
      description: 'Delete a product by ID. Admin only. Returns 409 Conflict if the product has active orders.',
      requestBody: null,
      response200: `HTTP 204 No Content`
    }
  };

  const apiEndpoints = document.querySelectorAll('.api-endpoint');
  const apiDetail    = document.getElementById('apiDetail');

  function renderEndpoint(key) {
    const ep = endpoints[key];
    if (!ep) return;

    const reqSection = ep.requestBody
      ? `<div class="endpoint-section-title">Request Body</div>
         <pre class="endpoint-code">${ep.requestBody}</pre>`
      : '';

    apiDetail.innerHTML = `
      <div class="endpoint-detail-header">
        <span class="method-badge ${ep.badge} endpoint-method-big">${ep.method}</span>
        <span class="endpoint-path">${ep.path}</span>
        ${ep.auth ? '<span class="endpoint-auth-badge">🔒 JWT Required</span>' : '<span class="endpoint-auth-badge" style="color:var(--green-400);border-color:rgba(74,222,128,0.3);background:rgba(74,222,128,0.08);">🔓 Public</span>'}
      </div>
      <p class="endpoint-description">${ep.description}</p>
      ${reqSection}
      <div class="endpoint-section-title">Response (200 / 201)</div>
      <pre class="endpoint-code">${ep.response200}</pre>
    `;
  }

  /* default */
  renderEndpoint('login');

  apiEndpoints.forEach(ep => {
    ep.addEventListener('click', () => {
      apiEndpoints.forEach(e => e.classList.remove('active'));
      ep.classList.add('active');
      renderEndpoint(ep.dataset.endpoint);
    });
  });
})();

/* ── Contact Form ── */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const sendBtn = document.getElementById('sendBtn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('contactName').value.trim();
    const email   = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) return;

    sendBtn.disabled = true;
    sendBtn.querySelector('.btn-text').textContent = 'Sending…';

    setTimeout(() => {
      form.reset();
      success.classList.remove('hidden');
      sendBtn.disabled = false;
      sendBtn.querySelector('.btn-text').textContent = 'Send Message';
      setTimeout(() => success.classList.add('hidden'), 5000);
    }, 1200);
  });
})();

/* ── Project Modals ── */
const modalData = {
  sms: {
    title: 'Student Management System',
    subtitle: 'Full-stack MVC web app with role-based CRUD and JWT authentication',
    tags: ['ASP.NET Core', 'C# .NET 8', 'MySQL', 'JWT', 'Identity', 'Bootstrap 5', 'EF Core'],
    description: 'A complete student management platform built using the MVC pattern. Administrators can manage students, courses, grading, and announcements. Role-based access control separates Student and Admin permissions. Built with Entity Framework Core for database access and fully tested with Postman.',
    features: [
      '✅ CRUD for Students, Courses, Grades',
      '✅ JWT-secured REST API layer',
      '✅ Admin & Student role separation',
      '✅ Bootstrap 5 responsive dashboard',
      '✅ MySQL database + EF Core migrations',
      '✅ Input validation & error handling',
      '✅ Postman collection tested',
      '✅ Pre-deployment regression testing'
    ],
    tech: ['ASP.NET Core 8', 'C#', 'MySQL 8', 'Entity Framework Core', 'JWT Bearer', 'ASP.NET Identity', 'Bootstrap 5', 'JavaScript']
  },
  auth: {
    title: 'Unified Authentication Platform',
    subtitle: 'Multi-provider OAuth 2.0 + JWT + ASP.NET Identity',
    tags: ['JWT', 'Google OAuth 2.0', 'GitHub OAuth', 'ASP.NET Identity', 'C#', 'Email OTP'],
    description: 'A centralized authentication system supporting four login strategies: JWT with refresh token rotation, Google OAuth 2.0, GitHub OAuth, and traditional ASP.NET Identity with email confirmation and OTP flows. Implements security best practices including account lockout, secure password hashing, CSRF protection, and rate limiting.',
    features: [
      '✅ JWT + Refresh Token Rotation',
      '✅ Google OAuth 2.0 Integration',
      '✅ GitHub OAuth Integration',
      '✅ ASP.NET Core Identity',
      '✅ OTP Email Verification',
      '✅ Account Lockout Protection',
      '✅ BCrypt Password Hashing',
      '✅ CSRF Token Validation'
    ],
    tech: ['ASP.NET Core 8', 'C#', 'JWT (HS256)', 'Google API', 'AspNet.Security.OAuth.GitHub', 'ASP.NET Identity', 'SMTP / MailKit', 'MySQL']
  },
  ecom: {
    title: 'E-Commerce REST API',
    subtitle: 'Complete CRUD REST API for a multi-category e-commerce backend',
    tags: ['REST API', 'ASP.NET Core', 'CRUD', 'Postman', 'JWT', 'Swagger'],
    description: 'A fully documented RESTful API for an e-commerce platform. Covers all CRUD operations for products, categories, orders, carts, and users. Secured with JWT bearer authentication, documented with Swagger/OpenAPI, and tested with a comprehensive Postman collection with automated assertion scripts.',
    features: [
      '✅ Full REST CRUD Endpoints',
      '✅ Swagger / OpenAPI UI',
      '✅ Pagination & Filtering',
      '✅ JWT Bearer Auth',
      '✅ Order & Cart Management',
      '✅ Postman Collection + Scripts',
      '✅ MySQL + EF Core',
      '✅ Regression Test Suite'
    ],
    tech: ['ASP.NET Core 8', 'C#', 'MySQL 8', 'Entity Framework Core', 'JWT', 'Swashbuckle / Swagger', 'Postman', 'JavaScript']
  },
  blog: {
    title: 'Blog & CMS Platform',
    subtitle: 'Content management with rich editor, admin dashboard, and dual CSS frameworks',
    tags: ['MVC', 'Bootstrap 5', 'Tailwind CSS', 'MySQL', 'C#', 'Rich Text'],
    description: 'A full-featured content management system built with ASP.NET Core MVC. Rich text editing, category management, comment moderation, SEO-friendly slug generation, and a complete admin dashboard. Responsive design implemented with both Bootstrap 5 and Tailwind CSS, demonstrating mastery of both frameworks.',
    features: [
      '✅ Rich Text CRUD Editor',
      '✅ Bootstrap 5 + Tailwind CSS',
      '✅ Admin Dashboard',
      '✅ MySQL Full-Text Search',
      '✅ SEO slug generation',
      '✅ Comment moderation',
      '✅ Image upload support',
      '✅ Responsive mobile-first UI'
    ],
    tech: ['ASP.NET Core 8 MVC', 'C#', 'MySQL 8', 'Entity Framework Core', 'Bootstrap 5', 'Tailwind CSS', 'JavaScript', 'Razor Views']
  },
  inv: {
    title: 'Inventory Management System',
    subtitle: 'Multi-role stock tracking with ASP.NET Identity and Tailwind CSS',
    tags: ['ASP.NET Identity', 'CRUD', 'MySQL', 'Tailwind CSS', 'C#', 'Multi-Role'],
    description: 'Real-time inventory management with multi-role access (Admin, Manager, Viewer). Track products, warehouses, suppliers, and purchase orders. Built with ASP.NET Identity for user/role management, Tailwind CSS for a clean mobile-first UI, and includes CSV/PDF export functionality.',
    features: [
      '✅ Real-Time Stock Tracking',
      '✅ Multi-Role Identity System',
      '✅ Mobile-First Tailwind UI',
      '✅ Supplier & PO Management',
      '✅ Export to CSV / PDF',
      '✅ Low-stock alerts',
      '✅ MySQL + EF Core',
      '✅ Postman API tests'
    ],
    tech: ['ASP.NET Core 8', 'C#', 'ASP.NET Identity', 'MySQL 8', 'Entity Framework Core', 'Tailwind CSS', 'JavaScript', 'DinkToPdf']
  },
  learn: {
    title: 'Learning Behavior Analytics',
    subtitle: 'Student analytics dashboard with JWT API and Google OAuth',
    tags: ['Learning Analytics', 'REST API', 'JWT', 'Google OAuth', 'MySQL', 'Dashboard'],
    description: 'An analytics platform that processes and visualizes student learning patterns, grade trends, attendance, and engagement metrics. The backend exposes a secure JWT-protected REST API with Google OAuth integration. The frontend dashboard includes interactive charts, sortable tables, and drill-down views per student.',
    features: [
      '✅ Analytics Dashboard with Charts',
      '✅ JWT-Secured API Endpoints',
      '✅ Google OAuth 2.0 Login',
      '✅ Student Progress Tracking',
      '✅ Grade Trend Visualization',
      '✅ MySQL Aggregate Queries',
      '✅ Postman Collection Tested',
      '✅ Manual & Regression Testing'
    ],
    tech: ['ASP.NET Core 8', 'C#', 'MySQL 8', 'JWT Bearer', 'Google OAuth 2.0', 'Entity Framework Core', 'Chart.js', 'Bootstrap 5']
  }
};

window.showProjectModal = function(key) {
  const data    = modalData[key];
  if (!data) return;
  const overlay = document.getElementById('modalOverlay');
  const body    = document.getElementById('modalBody');

  const featuresHtml = data.features.map(f =>
    `<div class="modal-feature">${f}</div>`
  ).join('');

  const tagsHtml = data.tags.map(t =>
    `<span class="tag">${t}</span>`
  ).join('');

  const techHtml = data.tech.map(t =>
    `<span class="modal-tech">${t}</span>`
  ).join('');

  body.innerHTML = `
    <h2 class="modal-title">${data.title}</h2>
    <p class="modal-subtitle">${data.subtitle}</p>
    <div class="modal-tag-row">${tagsHtml}</div>
    <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.7;">${data.description}</p>
    <div class="modal-section-title">Key Features</div>
    <div class="modal-feature-grid">${featuresHtml}</div>
    <div class="modal-section-title">Tech Stack Used</div>
    <div class="modal-tech-stack">${techHtml}</div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};

(function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ── Scroll Reveal ── */
(function initScrollReveal() {
  const elements = document.querySelectorAll(
    '.skill-category, .project-card, .testing-card, .contact-card, .arch-layer, .stat-card'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
})();

/* ── Smooth scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
