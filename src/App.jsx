import React from 'react';
import { Search, ShoppingCart, Globe, Menu } from 'lucide-react';

const coursesData = [
  {
    id: 1,
    title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
    instructor: "Andrei Neagoie",
    rating: 4.6,
    reviewCount: "10,820",
    price: 349.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop",
    badge: "Bestseller",
    students: "Best of Courses"
  },
  {
    id: 2,
    title: "Intro to AI Agents and Agentic AI",
    instructor: "Ed Freitas",
    rating: 4.4,
    reviewCount: "165 ratings",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=225&fit=crop",
    badge: "Bestseller"
  },
  {
    id: 3,
    title: "Artificial Intelligence (AI) Foundations for Developers",
    instructor: "Maven Analytics",
    rating: 5.0,
    reviewCount: "31 ratings",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=225&fit=crop",
    badge: "Highest Rated"
  },
  {
    id: 4,
    title: "The Complete Guide To AI Powered Salesforce Development",
    instructor: "Matt Saly",
    rating: 4.8,
    reviewCount: "76 ratings",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=400&h=225&fit=crop",
    badge: "Hot & New"
  }
];

const categories = [
  "Artificial Intelligence (AI)",
  "Python",
  "Microsoft Excel",
  "AI Agents & Agentic AI",
  "Digital Marketing",
  "Amazon AWS"
];

const trustedCompanies = [
  "Nasdaq",
  "Volkswagen",
  "Box",
  "NetApp",
  "Eventbrite"
];

const careerCards = [
  {
    id: 1,
    title: "Generative AI",
    students: "16M+",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    title: "IT Certifications",
    students: "15.5M+",
    image: "https://images.unsplash.com/photo-1579547621113-e4bb2a19bdd6?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Data Science",
    students: "9M+",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=300&fit=crop"
  }
];

// ============= COMPONENTS =============

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      padding: '12px 24px',
      borderBottom: '1px solid #d1d7dc',
      backgroundColor: 'white',
      gap: '16px'
    }}>
      <div style={{ fontSize: '28px', fontWeight: 'bold', marginRight: '16px' }}>udemy</div>
      
      <button style={{
        padding: '8px 12px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '14px'
      }}>
        Explore
      </button>
      
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        border: '1px solid #1c1d1f',
        borderRadius: '50px',
        padding: '8px 16px',
        maxWidth: '500px'
      }}>
        <Search size={20} style={{ marginRight: '8px', color: '#6a6f73' }} />
        <input
          type="text"
          placeholder="Search for anything"
          style={{
            border: 'none',
            outline: 'none',
            width: '100%',
            fontSize: '14px'
          }}
        />
      </div>
      
      <div style={{ display: 'flex', gap: '16px', marginLeft: 'auto', alignItems: 'center' }}>
        <button style={{ padding: '8px 12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
          Plans & Pricing
        </button>
        <button style={{ padding: '8px 12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
          Udemy Business
        </button>
        <button style={{ padding: '8px 12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
          Teach on Udemy
        </button>
        <ShoppingCart size={20} style={{ cursor: 'pointer' }} />
        <button style={{
          padding: '10px 16px',
          border: '1px solid #1c1d1f',
          background: 'white',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600'
        }}>
          Log in
        </button>
        <button style={{
          padding: '10px 16px',
          backgroundColor: '#1c1d1f',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600'
        }}>
          Sign up
        </button>
        <Globe size={20} style={{ cursor: 'pointer' }} />
      </div>
    </nav>
  );
};

const PromoBanner = () => {
  return (
    <div style={{
      backgroundColor: '#f7f9fa',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <span style={{ fontWeight: '600' }}>New-learner offer</span>
        <span style={{ marginLeft: '8px' }}>| Courses from £E259.99. Click button to see savings.</span>
        <span style={{ marginLeft: '8px', color: '#6a6f73' }}>Ends in 5h 68m 33s.</span>
      </div>
      <button style={{
        padding: '10px 20px',
        backgroundColor: '#a435f0',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '14px'
      }}>
        Click to redeem
      </button>
    </div>
  );
};

const HeroSection = () => {
  return (
    <div style={{
      backgroundColor: '#f7f9fa',
      padding: '60px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ maxWidth: '450px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '16px', lineHeight: '1.2' }}>
          Jump into learning — for less
        </h1>
        <p style={{ fontSize: '18px', color: '#2d2f31', marginBottom: '24px' }}>
          If you're new to Udemy, we've got good news. For a limited time, courses start at just £E259.99 for new learners!
        </p>
        <button style={{
          padding: '12px 24px',
          backgroundColor: '#a435f0',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '600'
        }}>
          Sign up now
        </button>
      </div>
      <div>
        <img 
          src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=500&h=400&fit=crop" 
          alt="Learning illustration"
          style={{ maxWidth: '500px', height: 'auto' }}
        />
      </div>
    </div>
  );
};

const CareerCards = () => {
  return (
    <div style={{ padding: '60px 24px', backgroundColor: 'white' }}>
      <h2 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
        Learn essential career and life skills
      </h2>
      <p style={{ color: '#6a6f73', marginBottom: '32px', fontSize: '16px' }}>
        Udemy helps you build in-demand skills fast and advance your career in a changing job market.
      </p>
      <div style={{ display: 'flex', gap: '24px' }}>
        {careerCards.map(card => (
          <div key={card.id} style={{
            flex: 1,
            border: '1px solid #d1d7dc',
            borderRadius: '8px',
            overflow: 'hidden',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}>
            <img 
              src={card.image} 
              alt={card.title}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '16px' }}>
              <div style={{ fontSize: '12px', color: '#6a6f73', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>👤</span>
                <span>{card.students}</span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {card.title}
                <span>→</span>
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AICareerSection = () => {
  return (
    <div style={{
      backgroundColor: '#2d2f31',
      color: 'white',
      padding: '60px 24px',
      margin: '40px 24px',
      borderRadius: '8px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ maxWidth: '450px' }}>
        <h2 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '16px' }}>
          Reimagine your career in the AI era
        </h2>
        <p style={{ fontSize: '16px', marginBottom: '24px', color: '#c0c4c7' }}>
          Future-proof your skills with Personal Plan, get access to a variety of fresh content from real-world experts.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>✓</span>
            <span>Learn AI and more</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>✓</span>
            <span>Prep for a certification</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>✓</span>
            <span>Practice with AI coaching</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>✓</span>
            <span>Advance your career</span>
          </div>
        </div>
        <button style={{
          padding: '12px 24px',
          backgroundColor: 'white',
          color: '#1c1d1f',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '600',
          marginBottom: '8px'
        }}>
          Learn more
        </button>
        <div style={{ fontSize: '14px', color: '#c0c4c7' }}>
          Starting at £E204.00/month
        </div>
      </div>
      <div>
        <img 
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=400&fit=crop" 
          alt="AI learning"
          style={{ maxWidth: '500px', height: 'auto', borderRadius: '8px' }}
        />
      </div>
    </div>
  );
};

const CategoryTabs = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <div style={{ padding: '60px 24px', backgroundColor: 'white' }}>
      <h2 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
        Skills to transform your career and life
      </h2>
      <p style={{ color: '#6a6f73', marginBottom: '24px', fontSize: '16px' }}>
        From critical skills to technical topics, Udemy supports your professional development.
      </p>
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '32px',
        borderBottom: '1px solid #d1d7dc',
        overflowX: 'auto'
      }}>
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === index ? '2px solid #1c1d1f' : '2px solid transparent',
              cursor: 'pointer',
              fontWeight: activeTab === index ? '600' : '400',
              fontSize: '14px',
              whiteSpace: 'nowrap'
            }}
          >
            {category}
          </button>
        ))}
      </div>
      <CourseGrid />
    </div>
  );
};

const CourseCard = ({ course }) => {
  return (
    <div style={{
      cursor: 'pointer',
      transition: 'transform 0.2s'
    }}>
      <img 
        src={course.image} 
        alt={course.title}
        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
      />
      <h3 style={{
        fontSize: '16px',
        fontWeight: '600',
        margin: '8px 0',
        lineHeight: '1.4',
        height: '44px',
        overflow: 'hidden'
      }}>
        {course.title}
      </h3>
      <p style={{ fontSize: '14px', color: '#6a6f73', margin: '4px 0' }}>
        {course.instructor}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: '4px 0' }}>
        <span style={{ fontWeight: '600', fontSize: '14px' }}>{course.rating}</span>
        <span style={{ color: '#f69c08' }}>★★★★★</span>
        <span style={{ fontSize: '12px', color: '#6a6f73' }}>({course.reviewCount})</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
        <span style={{ fontSize: '18px', fontWeight: '600' }}>£E{course.price}</span>
      </div>
      {course.badge && (
        <span style={{
          display: 'inline-block',
          backgroundColor: course.badge === "Bestseller" ? '#eceb98' : course.badge === "Highest Rated" ? '#ffc107' : '#ff6b6b',
          padding: '4px 8px',
          fontSize: '12px',
          fontWeight: '600',
          marginTop: '8px',
          borderRadius: '4px'
        }}>
          {course.badge}
        </span>
      )}
      {course.students && (
        <div style={{ fontSize: '12px', color: '#6a6f73', marginTop: '4px' }}>
          {course.students}
        </div>
      )}
    </div>
  );
};

const CourseGrid = () => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '24px'
    }}>
      {coursesData.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

const TrustedCompanies = () => {
  return (
    <div style={{
      padding: '60px 24px',
      backgroundColor: '#f7f9fa',
      textAlign: 'center'
    }}>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '32px', color: '#6a6f73' }}>
        Trusted by over 16,000 companies and millions of learners around the world
      </h2>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '48px',
        flexWrap: 'wrap'
      }}>
        {trustedCompanies.map((company, index) => (
          <div key={index} style={{
            fontSize: '32px',
            fontWeight: '600',
            color: '#6a6f73'
          }}>
            {company}
          </div>
        ))}
      </div>
    </div>
  );
};

// ============= MAIN APP =============
const App = () => {
  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif' }}>
      <PromoBanner />
      <Navbar />
      <HeroSection />
      <CareerCards />
      <AICareerSection />
      <CategoryTabs />
      <TrustedCompanies />
    </div>
  );
};

export default App;