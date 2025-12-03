import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="landing-page">
      <!-- Hero Section -->
      <header class="hero-section">
        <nav class="navbar">
          <div class="nav-container">
            <div class="brand">
              <div class="brand-icon">✉️</div>
              <span class="brand-name">Spark Mail</span>
            </div>
            <div class="nav-actions">
              <a routerLink="/login" class="nav-link">Sign In</a>
              <a routerLink="/signup" class="btn-primary">Get Started Free</a>
            </div>
          </div>
        </nav>

        <div class="hero-content">
          <div class="hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Now with +AI</span>
          </div>
          <h1 class="hero-title">Smart. Focused. Email.</h1>
          <p class="hero-description">
            Fast, cross-platform email designed to filter out the noise - so you can focus on what's important.
          </p>
          <div class="hero-actions">
            <a routerLink="/signup" class="btn-hero-primary">
              Get Started Free
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <a routerLink="/login" class="btn-hero-secondary">
              Sign In
            </a>
          </div>
          <div class="hero-stats">
            <div class="stat">
              <div class="stat-value">19.5M</div>
              <div class="stat-label">Downloads</div>
            </div>
            <div class="stat">
              <div class="stat-value">4.8★</div>
              <div class="stat-label">App Store Rating</div>
            </div>
            <div class="stat">
              <div class="stat-value">150K+</div>
              <div class="stat-label">Reviews</div>
            </div>
          </div>
        </div>

        <!-- Animated Background -->
        <div class="hero-background">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
        </div>
      </header>

      <!-- Features Section -->
      <section class="features-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Discover a new way of working</h2>
            <p class="section-description">
              We're defining a new approach to working - overcome information overload with tools designed to help you cut out unwanted distractions.
            </p>
          </div>

          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <h3 class="feature-title">Prioritize</h3>
              <p class="feature-description">
                Highlight important contacts with Priority and Pin functions, while streamlining your inbox with Group by Sender.
              </p>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 3h18v18H3zM9 9h6v6H9z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <h3 class="feature-title">Organize</h3>
              <p class="feature-description">
                Find better ways to work with Done Marker and Set Aside, while managing your time with Send Later and Reminders.
              </p>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="3" stroke-width="2"/>
                  <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <h3 class="feature-title">Focus</h3>
              <p class="feature-description">
                Spark is designed to nurture focus through the Home Screen and Smart Inbox. Quickly manage and filter the noise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- AI Assistant Section -->
      <section class="ai-section">
        <div class="container">
          <div class="ai-content">
            <div class="ai-badge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>+AI</span>
            </div>
            <h2 class="ai-title">AI Assistant</h2>
            <p class="ai-description">
              Find, summarize, and take action on anything in your inbox. Need help? Just ask.
            </p>
            <a routerLink="/signup" class="btn-ai">Learn More</a>
          </div>
          <div class="ai-visual">
            <div class="ai-card">
              <div class="ai-chat-bubble">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <p>Summarize emails from this week</p>
              </div>
              <div class="ai-response">
                <div class="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Workflow Section -->
      <section class="workflow-section">
        <div class="container">
          <h2 class="section-title">Refine your workflow</h2>
          <div class="workflow-grid">
            <div class="workflow-card">
              <h3>Filter out the noise</h3>
              <p>Focus on what's important and cut out unnecessary distractions.</p>
            </div>
            <div class="workflow-card">
              <h3>Build better habits</h3>
              <p>Intentionally nurture new habits and gain greater control of your workflow.</p>
            </div>
            <div class="workflow-card">
              <h3>Discover true productivity</h3>
              <p>Harness the tools you need to achieve what's important to you.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <h2 class="cta-title">Smart. Focused. Email.</h2>
          <p class="cta-description">Join millions of users who've transformed their email experience</p>
          <div class="cta-actions">
            <a routerLink="/signup" class="btn-cta-primary">Get Started Free</a>
            <a routerLink="/login" class="btn-cta-secondary">Sign In</a>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-brand">
              <div class="brand">
                <div class="brand-icon">✉️</div>
                <span class="brand-name">Spark Mail</span>
              </div>
              <p>Smart. Focused. Email.</p>
            </div>
            <div class="footer-links">
              <div class="footer-column">
                <h4>Product</h4>
                <a href="#">Features</a>
                <a href="#">Pricing</a>
                <a href="#">AI Assistant</a>
                <a href="#">Integrations</a>
              </div>
              <div class="footer-column">
                <h4>Company</h4>
                <a href="#">About</a>
                <a href="#">Blog</a>
                <a href="#">Careers</a>
                <a href="#">Contact</a>
              </div>
              <div class="footer-column">
                <h4>Legal</h4>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Security</a>
                <a href="#">GDPR</a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; 2025 Spark Mail. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    /* Landing Page Container */
    .landing-page {
      min-height: 100vh;
      background: white;
    }

    /* Navbar */
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--color-border-light);
      z-index: 1000;
      padding: var(--spacing-lg) 0;
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 var(--spacing-xl);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
    }

    .brand-icon {
      width: 40px;
      height: 40px;
      background: var(--gradient-primary);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: var(--shadow-sm);
    }

    .brand-name {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: var(--spacing-lg);
    }

    .nav-link {
      color: var(--color-text-secondary);
      text-decoration: none;
      font-weight: var(--font-weight-semibold);
      transition: var(--transition-all);
    }

    .nav-link:hover {
      color: var(--color-primary);
    }

    .btn-primary {
      padding: var(--spacing-sm) var(--spacing-lg);
      background: var(--gradient-primary);
      color: white;
      text-decoration: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-weight-semibold);
      box-shadow: var(--shadow-sm);
      transition: var(--transition-all);
    }

    .btn-primary:hover {
      box-shadow: var(--shadow-md), var(--shadow-glow);
      transform: translateY(-1px);
    }

    /* Hero Section */
    .hero-section {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: calc(80px + var(--spacing-4xl)) var(--spacing-xl) var(--spacing-4xl);
      overflow: hidden;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      text-align: center;
      animation: fadeIn 1s ease;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-lg);
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: var(--radius-full);
      color: white;
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-xl);
    }

    .hero-title {
      font-size: 72px;
      font-weight: var(--font-weight-black);
      color: white;
      margin: 0 0 var(--spacing-lg) 0;
      line-height: 1.1;
      animation: slideUp 0.8s ease 0.2s both;
    }

    .hero-description {
      font-size: var(--font-size-xl);
      color: rgba(255, 255, 255, 0.9);
      margin: 0 0 var(--spacing-2xl) 0;
      line-height: 1.6;
      animation: slideUp 0.8s ease 0.4s both;
    }

    .hero-actions {
      display: flex;
      gap: var(--spacing-lg);
      justify-content: center;
      margin-bottom: var(--spacing-3xl);
      animation: slideUp 0.8s ease 0.6s both;
    }

    .btn-hero-primary,
    .btn-hero-secondary {
      padding: var(--spacing-lg) var(--spacing-2xl);
      border-radius: var(--radius-lg);
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-bold);
      text-decoration: none;
      transition: var(--transition-all);
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
    }

    .btn-hero-primary {
      background: white;
      color: var(--color-primary);
      box-shadow: var(--shadow-xl);
    }

    .btn-hero-primary:hover {
      box-shadow: var(--shadow-2xl);
      transform: translateY(-2px);
    }

    .btn-hero-secondary {
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border: 2px solid white;
      color: white;
    }

    .btn-hero-secondary:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .hero-stats {
      display: flex;
      gap: var(--spacing-3xl);
      justify-content: center;
      animation: fadeIn 1s ease 0.8s both;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-bold);
      color: white;
      margin-bottom: var(--spacing-xs);
    }

    .stat-label {
      font-size: var(--font-size-sm);
      color: rgba(255, 255, 255, 0.8);
    }

    /* Hero Background */
    .hero-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      overflow: hidden;
      z-index: 1;
    }

    .shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
    }

    .shape-1 {
      width: 600px;
      height: 600px;
      top: -200px;
      right: -200px;
      animation: float 20s ease-in-out infinite;
    }

    .shape-2 {
      width: 400px;
      height: 400px;
      bottom: -100px;
      left: -100px;
      animation: float 15s ease-in-out infinite reverse;
    }

    .shape-3 {
      width: 300px;
      height: 300px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation: float 25s ease-in-out infinite;
    }

    /* Features Section */
    .features-section {
      padding: var(--spacing-4xl) var(--spacing-xl);
      background: var(--color-bg-secondary);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .section-header {
      text-align: center;
      margin-bottom: var(--spacing-3xl);
    }

    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0 0 var(--spacing-lg) 0;
    }

    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 700px;
      margin: 0 auto;
      line-height: 1.6;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--spacing-xl);
    }

    .feature-card {
      padding: var(--spacing-2xl);
      background: white;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-sm);
      transition: var(--transition-all);
    }

    .feature-card:hover {
      box-shadow: var(--shadow-lg);
      transform: translateY(-4px);
    }

    .feature-icon {
      width: 64px;
      height: 64px;
      background: var(--gradient-primary);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--spacing-lg);
      color: white;
    }

    .feature-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0 0 var(--spacing-md) 0;
    }

    .feature-description {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin: 0;
    }

    /* AI Section */
    .ai-section {
      padding: var(--spacing-4xl) var(--spacing-xl);
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .ai-section .container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--spacing-3xl);
      align-items: center;
    }

    .ai-badge {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-lg);
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: var(--radius-full);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-lg);
    }

    .ai-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin: 0 0 var(--spacing-lg) 0;
    }

    .ai-description {
      font-size: var(--font-size-lg);
      line-height: 1.6;
      margin: 0 0 var(--spacing-xl) 0;
      color: rgba(255, 255, 255, 0.9);
    }

    .btn-ai {
      display: inline-block;
      padding: var(--spacing-md) var(--spacing-2xl);
      background: white;
      color: var(--color-primary);
      text-decoration: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-weight-semibold);
      box-shadow: var(--shadow-lg);
      transition: var(--transition-all);
    }

    .btn-ai:hover {
      box-shadow: var(--shadow-xl);
      transform: translateY(-2px);
    }

    .ai-visual {
      display: flex;
      justify-content: center;
    }

    .ai-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: var(--radius-xl);
      padding: var(--spacing-xl);
      width: 100%;
      max-width: 400px;
    }

    .ai-chat-bubble {
      background: white;
      color: var(--color-text-primary);
      padding: var(--spacing-lg);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      margin-bottom: var(--spacing-lg);
      box-shadow: var(--shadow-md);
    }

    .ai-chat-bubble svg {
      flex-shrink: 0;
      color: var(--color-primary);
    }

    .ai-chat-bubble p {
      margin: 0;
      font-weight: var(--font-weight-semibold);
    }

    .ai-response {
      background: rgba(255, 255, 255, 0.1);
      padding: var(--spacing-lg);
      border-radius: var(--radius-lg);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .typing-indicator {
      display: flex;
      gap: var(--spacing-sm);
    }

    .typing-indicator span {
      width: 8px;
      height: 8px;
      background: white;
      border-radius: 50%;
      animation: bounce 1.4s infinite;
    }

    .typing-indicator span:nth-child(2) {
      animation-delay: 0.2s;
    }

    .typing-indicator span:nth-child(3) {
      animation-delay: 0.4s;
    }

    /* Workflow Section */
    .workflow-section {
      padding: var(--spacing-4xl) var(--spacing-xl);
      background: white;
    }

    .workflow-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--spacing-xl);
      margin-top: var(--spacing-3xl);
    }

    .workflow-card {
      padding: var(--spacing-2xl);
      background: var(--color-bg-secondary);
      border-radius: var(--radius-xl);
      border: 2px solid var(--color-border-light);
      transition: var(--transition-all);
    }

    .workflow-card:hover {
      border-color: var(--color-primary);
      transform: translateY(-4px);
    }

    .workflow-card h3 {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0 0 var(--spacing-md) 0;
    }

    .workflow-card p {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin: 0;
    }

    /* CTA Section */
    .cta-section {
      padding: var(--spacing-4xl) var(--spacing-xl);
      background: var(--color-bg-secondary);
      text-align: center;
    }

    .cta-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0 0 var(--spacing-lg) 0;
    }

    .cta-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      margin: 0 0 var(--spacing-2xl) 0;
    }

    .cta-actions {
      display: flex;
      gap: var(--spacing-lg);
      justify-content: center;
    }

    .btn-cta-primary,
    .btn-cta-secondary {
      padding: var(--spacing-lg) var(--spacing-2xl);
      border-radius: var(--radius-lg);
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-bold);
      text-decoration: none;
      transition: var(--transition-all);
    }

    .btn-cta-primary {
      background: var(--gradient-primary);
      color: white;
      box-shadow: var(--shadow-lg);
    }

    .btn-cta-primary:hover {
      box-shadow: var(--shadow-xl), var(--shadow-glow);
      transform: translateY(-2px);
    }

    .btn-cta-secondary {
      background: white;
      color: var(--color-primary);
      border: 2px solid var(--color-primary);
    }

    .btn-cta-secondary:hover {
      background: var(--color-primary);
      color: white;
    }

    /* Footer */
    .footer {
      padding: var(--spacing-4xl) var(--spacing-xl) var(--spacing-xl);
      background: var(--color-text-primary);
      color: white;
    }

    .footer-content {
      display: grid;
      grid-template-columns: 2fr 3fr;
      gap: var(--spacing-3xl);
      margin-bottom: var(--spacing-3xl);
    }

    .footer-brand p {
      color: rgba(255, 255, 255, 0.7);
      margin-top: var(--spacing-md);
    }

    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--spacing-2xl);
    }

    .footer-column h4 {
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-bold);
      margin: 0 0 var(--spacing-lg) 0;
    }

    .footer-column a {
      display: block;
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      margin-bottom: var(--spacing-sm);
      transition: var(--transition-all);
    }

    .footer-column a:hover {
      color: white;
    }

    .footer-bottom {
      padding-top: var(--spacing-xl);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      text-align: center;
      color: rgba(255, 255, 255, 0.5);
    }

    .footer-bottom p {
      margin: 0;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .hero-title {
        font-size: 56px;
      }

      .ai-section .container {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 40px;
      }

      .hero-description {
        font-size: var(--font-size-base);
      }

      .hero-actions {
        flex-direction: column;
      }

      .hero-stats {
        flex-direction: column;
        gap: var(--spacing-lg);
      }

      .features-grid,
      .workflow-grid {
        grid-template-columns: 1fr;
      }

      .footer-content {
        grid-template-columns: 1fr;
      }

      .footer-links {
        grid-template-columns: 1fr;
      }

      .cta-actions {
        flex-direction: column;
      }

      .nav-actions {
        gap: var(--spacing-md);
      }

      .btn-primary {
        padding: var(--spacing-xs) var(--spacing-md);
        font-size: var(--font-size-sm);
      }
    }
  `]
})
export class LandingComponent {}
