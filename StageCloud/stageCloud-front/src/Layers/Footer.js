import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRss
} from '@fortawesome/free-solid-svg-icons';
import { 
  faTwitch, 
  faSteam, 
  faFacebook, 
  faTwitter, 
  faPinterest,
  faGooglePlusG
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const socialIcons = [
    { name: 'rss', icon: faRss },
    { name: 'twitch', icon: faTwitch },
    { name: 'steam', icon: faSteam },
    { name: 'facebook', icon: faFacebook },
    { name: 'google-plus', icon: faGooglePlusG },
    { name: 'twitter', icon: faTwitter },
    { name: 'pinterest', icon: faPinterest }
  ];

  return (
    <footer className="nk-footer">
      <div className="container">
        <div className="nk-gap-3"></div>
        <div className="row">
          <div className="col-md-6">
            <div className="nk-widget">
              <h4 className="nk-widget-title">
                <span className="text-main-1">Contact</span> With Us
              </h4>
              <div className="nk-widget-content">
                <form className="nk-form">
                  <div className="row">
                    <div className="col-md-6">
                      <input type="email" className="form-control" placeholder="Email *" />
                    </div>
                    <div className="col-md-6">
                      <input type="text" className="form-control" placeholder="Name *" />
                    </div>
                  </div>
                  <div className="nk-gap"></div>
                  <textarea className="form-control" rows="5" placeholder="Message *"></textarea>
                  <div className="nk-gap-1"></div>
                  <button type="button" className="nk-btn nk-btn-rounded nk-btn-color-white">
                    <span>Send</span> ✈
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="nk-widget">
              <h4 className="nk-widget-title">
                <span className="text-main-1">Latest</span> Posts
              </h4>
              <div className="nk-widget-content">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="nk-widget-post-2">
                      <a href="blog-article.html" className="nk-post-image">
                        <img src="/assets/images/post-1-sm.jpg" alt="" />
                      </a>
                      <div className="nk-post-title">
                        <a href="blog-article.html">Smell magic in the air. Or maybe barbecue</a>
                      </div>
                      <div className="nk-post-date">
                        <span className="fa fa-calendar"></span> Sep 18, 2018
                        <span className="fa fa-comments"></span> <a href="#">4</a>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="nk-widget-post-2">
                      <a href="blog-article.html" className="nk-post-image">
                        <img src="/assets/images/post-2-sm.jpg" alt="" />
                      </a>
                      <div className="nk-post-title">
                        <a href="blog-article.html">Grab your sword and fight the Horde</a>
                      </div>
                      <div className="nk-post-date">
                        <span className="fa fa-calendar"></span> Sep 5, 2018
                        <span className="fa fa-comments"></span> <a href="#">7</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="nk-widget">
              <h4 className="nk-widget-title">
                <span className="text-main-1">In</span> Twitter
              </h4>
              <div className="nk-widget-content">
                <div className="nk-twitter-list"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="nk-gap-3"></div>
      </div>
    </footer>
  );
};

export default Footer;
