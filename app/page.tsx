'use client'

import { useState } from 'react'
import { FaTools, FaClock, FaCheckCircle, FaPhone, FaEnvelope, FaMapMarkerAlt, FaStar, FaShieldAlt, FaBars, FaTimes, FaCircle } from 'react-icons/fa'
import styles from './page.module.css'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <FaCircle className={styles.logoIcon} />
            <span>TireExpress Mobile</span>
          </div>
          <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </nav>
          <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <a href="tel:1-800-TIRE-NOW" className={styles.ctaButton}>
            <FaPhone /> Call Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Professional Mobile Tire Service</h1>
          <p className={styles.heroSubtitle}>We Come to You - Fast, Reliable, Expert Tire Service</p>
          <div className={styles.heroButtons}>
            <a href="tel:1-800-TIRE-NOW" className={styles.primaryButton}>
              <FaPhone /> Book Now: 1-800-TIRE-NOW
            </a>
            <a href="#services" className={styles.secondaryButton}>
              View Services
            </a>
          </div>
          <div className={styles.heroFeatures}>
            <div className={styles.heroFeature}>
              <FaClock />
              <span>24/7 Service</span>
            </div>
            <div className={styles.heroFeature}>
              <FaCheckCircle />
              <span>Licensed & Insured</span>
            </div>
            <div className={styles.heroFeature}>
              <FaStar />
              <span>4.9★ Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.services}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Our Services</h2>
          <p className={styles.sectionSubtitle}>Complete tire solutions delivered to your location</p>
          <div className={styles.serviceGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaCircle />
              </div>
              <h3>Tire Installation</h3>
              <p>Professional installation of new tires at your home, office, or anywhere you need us.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaTools />
              </div>
              <h3>Tire Repair</h3>
              <p>Quick and reliable tire repair services including puncture fixes and leak detection.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaShieldAlt />
              </div>
              <h3>Tire Rotation</h3>
              <p>Regular tire rotation to extend tire life and ensure even wear patterns.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaCheckCircle />
              </div>
              <h3>Emergency Service</h3>
              <p>24/7 emergency tire service for flat tires, blowouts, and roadside assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className={styles.sectionContent}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <h2 className={styles.sectionTitle}>Why Choose TireExpress Mobile?</h2>
              <div className={styles.aboutFeature}>
                <FaCheckCircle className={styles.checkIcon} />
                <div>
                  <h3>Convenience First</h3>
                  <p>No need to drive to a shop. We bring professional tire service directly to your location.</p>
                </div>
              </div>
              <div className={styles.aboutFeature}>
                <FaCheckCircle className={styles.checkIcon} />
                <div>
                  <h3>Expert Technicians</h3>
                  <p>ASE-certified technicians with years of experience handling all tire brands and vehicle types.</p>
                </div>
              </div>
              <div className={styles.aboutFeature}>
                <FaCheckCircle className={styles.checkIcon} />
                <div>
                  <h3>Quality Guaranteed</h3>
                  <p>We stand behind our work with a satisfaction guarantee and warranty on all services.</p>
                </div>
              </div>
              <div className={styles.aboutFeature}>
                <FaCheckCircle className={styles.checkIcon} />
                <div>
                  <h3>Competitive Pricing</h3>
                  <p>Fair, transparent pricing with no hidden fees. Get more value without the overhead costs.</p>
                </div>
              </div>
            </div>
            <div className={styles.aboutStats}>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>10,000+</div>
                <div className={styles.statLabel}>Tires Installed</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>5,000+</div>
                <div className={styles.statLabel}>Happy Customers</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>Emergency Service</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>100%</div>
                <div className={styles.statLabel}>Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className={styles.pricing}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Transparent Pricing</h2>
          <p className={styles.sectionSubtitle}>No hidden fees, just honest service</p>
          <div className={styles.pricingGrid}>
            <div className={styles.pricingCard}>
              <h3>Basic Service</h3>
              <div className={styles.price}>$49</div>
              <p className={styles.priceLabel}>per tire</p>
              <ul className={styles.pricingFeatures}>
                <li><FaCheckCircle /> Tire Installation</li>
                <li><FaCheckCircle /> Balancing</li>
                <li><FaCheckCircle /> Valve Stem</li>
                <li><FaCheckCircle /> Disposal Fee Included</li>
              </ul>
            </div>
            <div className={`${styles.pricingCard} ${styles.featured}`}>
              <div className={styles.popularBadge}>Most Popular</div>
              <h3>Complete Package</h3>
              <div className={styles.price}>$89</div>
              <p className={styles.priceLabel}>per tire</p>
              <ul className={styles.pricingFeatures}>
                <li><FaCheckCircle /> Everything in Basic</li>
                <li><FaCheckCircle /> Alignment Check</li>
                <li><FaCheckCircle /> Tire Rotation</li>
                <li><FaCheckCircle /> Pressure Monitoring</li>
                <li><FaCheckCircle /> 1-Year Warranty</li>
              </ul>
            </div>
            <div className={styles.pricingCard}>
              <h3>Emergency Service</h3>
              <div className={styles.price}>$129</div>
              <p className={styles.priceLabel}>per tire</p>
              <ul className={styles.pricingFeatures}>
                <li><FaCheckCircle /> 24/7 Availability</li>
                <li><FaCheckCircle /> Priority Response</li>
                <li><FaCheckCircle /> All Services Included</li>
                <li><FaCheckCircle /> Roadside Assistance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <p className={styles.sectionSubtitle}>Ready to schedule your mobile tire service?</p>
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <FaPhone className={styles.contactIcon} />
                <div>
                  <h3>Phone</h3>
                  <p>1-800-TIRE-NOW</p>
                  <p className={styles.contactNote}>Available 24/7</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <FaEnvelope className={styles.contactIcon} />
                <div>
                  <h3>Email</h3>
                  <p>service@tireexpress.com</p>
                  <p className={styles.contactNote}>Response within 2 hours</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <FaMapMarkerAlt className={styles.contactIcon} />
                <div>
                  <h3>Service Area</h3>
                  <p>Metro Area & Surrounding</p>
                  <p className={styles.contactNote}>50-mile radius</p>
                </div>
              </div>
            </div>
            <div className={styles.contactForm}>
              <h3>Request a Quote</h3>
              <form>
                <input type="text" placeholder="Your Name" required />
                <input type="tel" placeholder="Phone Number" required />
                <input type="email" placeholder="Email Address" required />
                <select required>
                  <option value="">Select Service</option>
                  <option value="installation">Tire Installation</option>
                  <option value="repair">Tire Repair</option>
                  <option value="rotation">Tire Rotation</option>
                  <option value="emergency">Emergency Service</option>
                </select>
                <textarea placeholder="Additional Details" rows={4}></textarea>
                <button type="submit" className={styles.submitButton}>
                  Get Free Quote
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerGrid}>
            <div className={styles.footerColumn}>
              <div className={styles.footerLogo}>
                <FaCircle />
                <span>TireExpress Mobile</span>
              </div>
              <p>Professional mobile tire service that comes to you. Fast, reliable, and convenient.</p>
            </div>
            <div className={styles.footerColumn}>
              <h4>Quick Links</h4>
              <a href="#services">Services</a>
              <a href="#about">About Us</a>
              <a href="#pricing">Pricing</a>
              <a href="#contact">Contact</a>
            </div>
            <div className={styles.footerColumn}>
              <h4>Services</h4>
              <a href="#services">Tire Installation</a>
              <a href="#services">Tire Repair</a>
              <a href="#services">Tire Rotation</a>
              <a href="#services">Emergency Service</a>
            </div>
            <div className={styles.footerColumn}>
              <h4>Contact</h4>
              <p>1-800-TIRE-NOW</p>
              <p>service@tireexpress.com</p>
              <p>Available 24/7</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 TireExpress Mobile. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
