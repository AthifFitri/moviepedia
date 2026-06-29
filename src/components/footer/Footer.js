import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <div className="footer">
            <div className="sb__footer section__padding">
                <div className="sb__footer-links">
                    <div className="sb__footer-below">
                        <div className="sb__footer-copyright">
                            <p>
                                {/* @{new Date().getFullYear()} Moviepedia. All right reserved. */}
                                @2023 Moviepedia. All right reserved.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer; 