import { Link } from 'react-router-dom';
import { CiHome } from "react-icons/ci";
import { IoIosArrowForward, IoIosArrowDown,IoIosNotifications  } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";

import { MdOutlineEmail } from "react-icons/md";

import { useState } from 'react';

import './index.css';

const SideandTopBar = () => {
  const [isPartnersOpen, setIsPartnersOpen] = useState(false);  
  const [isEventsOpen, setIsEventsOpen] = useState(false);
  const [isPaymentsOpen, setIsPaymentsOpen] = useState(false); 
  const [activeLink, setActiveLink] = useState('Dashboard');

  const handlePartnersAccordionToggle = () => {
    setIsPartnersOpen(!isPartnersOpen);
    setIsEventsOpen(false);  
    setIsPaymentsOpen(false); 
  };

  const handleEventsAccordionToggle = () => {
    setIsEventsOpen(!isEventsOpen);
    setIsPartnersOpen(false);
    setIsPaymentsOpen(false); 
  };

  const handlePaymentAccordionToggle = () => {
    setIsPaymentsOpen(!isPaymentsOpen);
    setIsPartnersOpen(false);  
    setIsEventsOpen(false);    
  };

  const handleLinkClick = (linkName) => {
    setActiveLink(linkName);
  };

  return (
    <>
      <div className='top-bar'>
        <div className='text-posistion'>
          <h1 className='nav-head-text'>Dashboard</h1>
          <div className='end-card-text'>
          <input type='text' placeholder='search here' className='search-input' />
          <div className='flex-icons--items'>
          <MdOutlineEmail className='icon-email' />
          <IoIosNotifications className='icon-email' />
          <div className='profile-image'></div>
          <p>Admin</p>
          <IoSettingsOutline className='icon-email' />


          </div>

        </div>
        </div>
       
        
      </div>
      <div className='main-side-bar'>
        <div className='image-card'>
          <img src='../../../images/Logo.svg' alt="Logo" />
        </div>

        <div className='side-items-card'>
          <div>
            <div className={`items-card ${activeLink === 'Dashboard' ? 'active-link' : ''}`} onClick={() => {
              setActiveLink('Dashboard');
              setIsPartnersOpen(false);
              setIsEventsOpen(false);  
              setIsPaymentsOpen(false); 
            }}>
              <div className='flex-items-nav'>
                <CiHome className='icon-image' />
                <Link className='link-text' to="/">Dashboard</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>

            <div className={`items-card ${activeLink === 'Partners' ? 'active-link' : ''}`} onClick={() => handleLinkClick('Partners')}>
              <div className='flex-items-nav' onClick={handlePartnersAccordionToggle}>
                <CiHome className='icon-image' />
                <Link className='link-text'>Partners</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>


            <div className={`accordion-links ${isPartnersOpen ? 'open' : ''}`}>
              <div className="accordion-item">
                <Link
                  to="/allpartners"
                  className={`link-text-item ${activeLink === 'Option 1' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 1')}
                >
                  All Event Partners
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/approvedpartners"
                  className={`link-text-item ${activeLink === 'Option 2' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 2')}
                >
                  Approved Partners
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="pendingpartners"
                  className={`link-text-item ${activeLink === 'Option 3' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 3')}
                >
                  Pending KYC Partner
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/partners/option3"
                  className={`link-text-item ${activeLink === 'Option 4' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 4')}
                >
                  Statistics
                </Link>
              </div>
            </div>

           
            <div className={`items-card ${activeLink === 'Events' ? 'active-link' : ''}`} onClick={() => handleLinkClick('Events')}>
              <div className='flex-items-nav' onClick={handleEventsAccordionToggle}>
                <CiHome className='icon-image' />
                <Link className='link-text'>Events</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>

            {/* Apply the 'open' class when isEventsOpen is true */}
            <div className={`accordion-links ${isEventsOpen ? 'open' : ''}`}>
              <div className="accordion-item">
                <Link
                  to="/events/option1"
                  className={`link-text-item ${activeLink === 'Option 4' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 4')}
                >
                  All Events
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/events/option2"
                  className={`link-text-item ${activeLink === 'Option 5' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 5')}
                >
                  Upcoming Events
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/events/option3"
                  className={`link-text-item ${activeLink === 'Option 6' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 6')}
                >
                  Past Events
                </Link>
              </div>

              <div className="accordion-item">
                <Link
                  to="/events/option4"
                  className={`link-text-item ${activeLink === 'Option 7' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 7')}
                >
                  Pending Events
                </Link>
              </div>

              <div className="accordion-item">
                <Link
                  to="/events/option4"
                  className={`link-text-item ${activeLink === 'Option 8' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 8')}
                >
                  Rejected Events
                </Link>
              </div>

              <div className="accordion-item">
                <Link
                  to="/events/option4"
                  className={`link-text-item ${activeLink === 'Option 9' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 9')}
                >
                  Events Statistics
                </Link>
              </div>
            </div>

            {/* Payments Accordion */}
            <div className={`items-card ${activeLink === 'Payments' ? 'active-link' : ''}`} onClick={() => handleLinkClick('Payments')}>
              <div className='flex-items-nav' onClick={handlePaymentAccordionToggle}>
                <CiHome className='icon-image' />
                <Link className='link-text'>Payments</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>

            {/* Apply the 'open' class when isPaymentsOpen is true */}
            <div className={`accordion-links ${isPaymentsOpen ? 'open' : ''}`}>
              <div className="accordion-item">
                <Link
                  to="/payments/option1"
                  className={`link-text-item ${activeLink === 'Option 10' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 10')}
                >
                  All Payments
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/payments/option2"
                  className={`link-text-item ${activeLink === 'Option 11' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 11')}
                >
                  Completed Payments
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/payments/option3"
                  className={`link-text-item ${activeLink === 'Option 12' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 12')}
                >
                  Pending Payments
                </Link>
              </div>
              <div className="accordion-item">
                <Link
                  to="/payments/option4"
                  className={`link-text-item ${activeLink === 'Option 13' ? 'active-link-items' : ''}`}
                  onClick={() => handleLinkClick('Option 13')}
                >
                  Failed Payments
                </Link>
              </div>
            </div>
            <div className={`items-card ${activeLink === 'Analytics ' ? 'active-link' : ''}`} onClick={() => {
              setActiveLink('Analytics  ');
              setIsPartnersOpen(false);
              setIsEventsOpen(false);  // Close both accordions when switching to Dashboard
            }}>
              <div className='flex-items-nav'>
                <CiHome className='icon-image' />
                <Link className='link-text' to="/">Analytics    </Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>
            <div className={`items-card ${activeLink === 'Customers' ? 'active-link' : ''}`} onClick={() => {
              setActiveLink('Customers');
              setIsPartnersOpen(false);
              setIsEventsOpen(false);  // Close both accordions when switching to Dashboard
            }}>
              <div className='flex-items-nav'>
                <CiHome className='icon-image' />
                <Link className='link-text' to="/">Customers</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>
            <div className={`items-card ${activeLink === 'orderslist' ? 'active-link' : ''}`} onClick={() => {
              setActiveLink('orderslist');
              setIsPartnersOpen(false);
              setIsEventsOpen(false);  // Close both accordions when switching to Dashboard
            }}>
              <div className='flex-items-nav'>
                <CiHome className='icon-image' />
                <Link className='link-text' to="/">Orders List</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>
            <div className={`items-card ${activeLink === 'Reviews' ? 'active-link' : ''}`} onClick={() => {
              setActiveLink('Reviews');
              setIsPartnersOpen(false);
              setIsEventsOpen(false);  // Close both accordions when switching to Dashboard
            }}>
              <div className='flex-items-nav'>
                <CiHome className='icon-image' />
                <Link className='link-text' to="/">Reviews</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>

            <div className={`items-card ${activeLink === 'LogOut' ? 'active-link' : ''}`} onClick={() => {
              setActiveLink('LogOut');
              setIsPartnersOpen(false);
              setIsEventsOpen(false);  // Close both accordions when switching to Dashboard
            }}>
              <div className='flex-items-nav'>
                <CiHome className='icon-image' />
                <Link className='link-text' to="/">LogOut</Link>
              </div>
              <IoIosArrowForward className='icon-image color-image' />
              <IoIosArrowDown className='icon-image color-image2' />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SideandTopBar;
