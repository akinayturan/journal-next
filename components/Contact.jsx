import React from 'react';
import { getSiteConfig } from '@/config/site-config';

const Contact = () => {
  const site = getSiteConfig();

  return (
      <div>
        <section className="contact-info-one">
          <div className="container">
            <div className="row">
              {site.contactPage.cards.map((card) => (
                <div key={card.title} className="col-lg-6">
                  <div className="contact-info-one__single">
                    <div className="contact-info-one__icon"><i className={card.icon}></i>
                    </div>
                    <h2 className="contact-info-one__title">{card.title}</h2>
                    <p className="contact-info-one__text">
                      {card.lines.map((line, index) => (
                        <React.Fragment key={line}>
                          {index > 0 ? <br /> : null}
                          {line}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
  );
};

export default Contact;
