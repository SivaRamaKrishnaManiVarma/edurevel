/**
 * EduRevel Main Interactive JavaScript
 * Accessible mobile navigation, FAQ accordion, WhatsApp enquiry routing, and WebMCP tools.
 */

const EDUREVEL_WHATSAPP_NUMBER = '917730912808';

const EDUREVEL_PAGE_ROUTES = {
  home: './',
  about: 'about',
  'ai-fullstack-internship': 'ai-fullstack-internship',
  'other-learning-options': 'other-learning-options',
  'for-colleges': 'for-colleges',
  contact: 'contact',
  privacy: 'privacy',
  terms: 'terms'
};

const EDUREVEL_OFFERING_LABELS = {
  '5-month-internship': '5-Month AI Full-Stack Engineering Internship (Offline)',
  'evening-track': 'Evening Live Track (6 to 8 PM) - Tailor-made for College Students',
  'online-track': 'Completely Online Flexible Track - Tailor-made for College Students',
  'institutional-socs-fdps': 'Institutional Collaboration for Colleges (SoCs / FDPs)',
  general: 'General Technical Question'
};

const EDUREVEL_PROGRAMMES = {
  entity: 'EduRevel (associated with MindRevel Innovations Pvt. Ltd.)',
  openAccess: 'Open to students and learners across all degrees and branches; no B.Tech or prior coding background required.',
  contact: {
    whatsapp: '+91 77309 12808',
    contactPage: 'https://edurevel.com/contact'
  },
  internship: [
    {
      name: 'AI Full-Stack Engineering Internship',
      duration: '5 months',
      format: 'Full-time offline at company premises',
      focus: [
        'Full-Stack Web Engineering',
        'Generative AI & Prompt Engineering',
        'Practical AI Integration',
        'Simulated Corporate Software-Team Experience (Assigned Work, Feature Engineering, Team Coordination, Review & Integration, Shared Deliverable)'
      ],
      url: 'https://edurevel.com/ai-fullstack-internship'
    }
  ],
  'college-tracks': [
    {
      name: 'Evening Live Track (6:00 PM - 8:00 PM)',
      duration: '4 months',
      format: 'Daily live interactive evening classes, coding labs, and recordings',
      domains: ['GenAI with Python', 'AI & Machine Learning', 'LLM Engineering', 'Python Full Stack', 'MERN Stack', 'Flutter Development'],
      url: 'https://edurevel.com/other-learning-options'
    },
    {
      name: 'Completely Online Flexible Track',
      duration: '4 months',
      format: 'Self-paced lecture recordings with weekly live mentor Q&A and milestone evaluation',
      domains: ['GenAI with Python', 'AI & Machine Learning', 'LLM Engineering', 'Python Full Stack', 'MERN Stack', 'Flutter Development'],
      url: 'https://edurevel.com/other-learning-options'
    }
  ],
  institutional: [
    {
      name: 'Systems of Courses (SoCs)',
      format: 'Multi-semester industry-led pathways for colleges',
      url: 'https://edurevel.com/for-colleges#socs'
    },
    {
      name: 'Faculty Development Programmes (FDPs)',
      format: 'Hands-on technical immersion for college faculty',
      url: 'https://edurevel.com/for-colleges#fdps'
    },
    {
      name: 'College Technical Training',
      format: 'Concentrated student bootcamps and workshops',
      url: 'https://edurevel.com/for-colleges#institutional'
    }
  ]
};

/**
 * Build a verified WhatsApp enquiry URL with a structured prefilled message.
 */
function buildWhatsappEnquiryUrl({ offering, name = '', message = '' }) {
  const intro = name ? `Hi EduRevel, my name is ${name}.` : 'Hi EduRevel,';
  const note = message ? ` Message: ${message}` : '';
  const whatsappText = `${intro} I am inquiring regarding: ${offering}.${note}`;
  return `https://wa.me/${EDUREVEL_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
}

function toMcpTextResult(payload) {
  return {
    content: [
      {
        type: 'text',
        text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2)
      }
    ]
  };
}

/**
 * Register client-side WebMCP tools when a browser agent runtime exposes modelContext.
 */
function registerWebMcpTools() {
  const modelContext =
    (typeof navigator !== 'undefined' && navigator.modelContext) ||
    (typeof document !== 'undefined' && document.modelContext);

  if (!modelContext || typeof modelContext.registerTool !== 'function') {
    return;
  }
  if (typeof window !== 'undefined' && window.__edurevelWebMcpRegistered) {
    return;
  }
  if (typeof window !== 'undefined') {
    window.__edurevelWebMcpRegistered = true;
  }

  const tools = [
    {
      name: 'list_programmes',
      description: 'List EduRevel training programmes, durations, delivery formats, open-access policy, and available course domains.',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['all', 'internship', 'college-tracks', 'institutional'],
            description: 'Optional programme category filter. Defaults to all.'
          }
        }
      },
      execute: async ({ category = 'all' } = {}) => {
        if (category !== 'all' && Object.prototype.hasOwnProperty.call(EDUREVEL_PROGRAMMES, category)) {
          return toMcpTextResult({
            entity: EDUREVEL_PROGRAMMES.entity,
            openAccess: EDUREVEL_PROGRAMMES.openAccess,
            contact: EDUREVEL_PROGRAMMES.contact,
            [category]: EDUREVEL_PROGRAMMES[category]
          });
        }
        return toMcpTextResult(EDUREVEL_PROGRAMMES);
      }
    },
    {
      name: 'get_enquiry_route',
      description: 'Generate a verified EduRevel WhatsApp enquiry URL and admissions contact route for a chosen programme.',
      inputSchema: {
        type: 'object',
        properties: {
          offering: {
            type: 'string',
            enum: Object.keys(EDUREVEL_OFFERING_LABELS),
            description: 'Target programme or collaboration track.'
          },
          name: {
            type: 'string',
            description: 'Optional prospective learner or institution representative name.'
          },
          message: {
            type: 'string',
            description: 'Optional question or note to include in the enquiry.'
          }
        },
        required: ['offering']
      },
      execute: async ({ offering, name = '', message = '' } = {}) => {
        const offeringLabel = EDUREVEL_OFFERING_LABELS[offering] || EDUREVEL_OFFERING_LABELS.general;
        const whatsappUrl = buildWhatsappEnquiryUrl({
          offering: offeringLabel,
          name: String(name || '').trim(),
          message: String(message || '').trim()
        });
        return toMcpTextResult({
          offering: offeringLabel,
          whatsappNumber: '+91 77309 12808',
          whatsappUrl,
          contactPage: 'https://edurevel.com/contact'
        });
      }
    },
    {
      name: 'navigate_edurevel',
      description: 'Navigate to a specific EduRevel page in the current browser tab.',
      inputSchema: {
        type: 'object',
        properties: {
          page: {
            type: 'string',
            enum: Object.keys(EDUREVEL_PAGE_ROUTES),
            description: 'Destination page identifier.'
          }
        },
        required: ['page']
      },
      execute: async ({ page } = {}) => {
        const target = EDUREVEL_PAGE_ROUTES[page];
        if (!target) {
          return toMcpTextResult({ error: `Unknown page "${page}".` });
        }
        if (typeof window !== 'undefined' && window.location) {
          window.location.href = target;
        }
        return toMcpTextResult({ navigatedTo: target });
      }
    }
  ];

  tools.forEach((tool) => {
    try {
      modelContext.registerTool(tool);
    } catch (_) {
      // Ignore duplicate or unsupported registration errors in partial WebMCP polyfills.
    }
  });
}

registerWebMcpTools();

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const siteNav = document.querySelector('.site-nav');

  if (menuBtn && siteNav) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', !isExpanded);
      siteNav.classList.toggle('is-open');
    });

    // Close mobile nav when clicking a link
    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (siteNav.classList.contains('is-open')) {
          siteNav.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // 2. Accessible FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      
      // Close other accordion items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-active');
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (isExpanded) {
        item.classList.remove('is-active');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Contact Form Handler (Client validation and WhatsApp prefill generation)
  const contactForm = document.getElementById('enquiryForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const phoneInput = document.getElementById('phone');
      const offeringSelect = document.getElementById('offering');
      const messageInput = document.getElementById('message');
      const formFeedback = document.getElementById('formFeedback');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const offering = offeringSelect ? offeringSelect.value : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !phone) {
        if (formFeedback) {
          formFeedback.innerHTML = '<div style="color: #c53030; background: #fff5f5; padding: 12px; border-radius: 6px; border: 1px solid #feb2b2; margin-top: 15px;">Please provide your name and phone number to proceed.</div>';
        }
        return;
      }

      // Format WhatsApp query
      const whatsappUrl = buildWhatsappEnquiryUrl({ offering, name, message });

      if (formFeedback) {
        formFeedback.innerHTML = `
          <div style="color: #22543d; background: #f0fff4; padding: 16px; border-radius: 8px; border: 1px solid #9ae6b4; margin-top: 20px;">
            <p style="font-weight: 700; margin-bottom: 8px;">Enquiry Ready</p>
            <p style="margin-bottom: 12px; font-size: 0.95rem;">Click below to send your enquiry directly to the EduRevel admissions team on WhatsApp:</p>
            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="display: inline-flex;">
              Continue to WhatsApp (+91 77309 12808)
            </a>
          </div>
        `;
      }
    });
  }

  // 4. Folder Cards Accessible Interaction (Touch & Keyboard support)
  const folderCards = document.querySelectorAll('.folder-card');
  if (folderCards.length > 0) {
    folderCards.forEach(card => {
      card.addEventListener('click', () => {
        const wasActive = card.classList.contains('is-active');
        folderCards.forEach(c => c.classList.remove('is-active'));
        if (!wasActive) {
          card.classList.add('is-active');
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const wasActive = card.classList.contains('is-active');
          folderCards.forEach(c => c.classList.remove('is-active'));
          if (!wasActive) {
            card.classList.add('is-active');
          }
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.folder-card')) {
        folderCards.forEach(c => c.classList.remove('is-active'));
      }
    });
  }
});
