import React from "react";
import "./Privcy.css";

const Privacy = () => {
    
    return (
        <div className="main">
            <div className="one">
                <h3>Privacy Policy</h3>
                <p>At our laptop selling e-commerce website, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or make a purchase.</p>
            </div>
            <div className="second">
                <div className="title">1 Information We Collect:</div>
                    <ul>
                        <li>Personal Information: When you register an account, place an order, or participate in promotions, we may collect personal information such as your name, email address, shipping address, and payment details.</li>
                        <li>Browsing Information: We automatically collect certain information about your device, including your IP address, browser type, and pages visited, to improve our website's performance and enhance your browsing experience.</li>
                        <li>Cookies: We use cookies to track your preferences, customize your shopping experience, and analyze website traffic. You can adjust your browser settings to reject cookies, but this may limit certain functionalities of our website.</li>
                    </ul>
                <div className="title">2 How We Use Your Information:</div>
                <ul>
                    <li>Order Processing: We use your personal information to process orders, deliver products, and provide customer support.</li>
                    <li>Communication: We may send you order confirmations, updates on your shipment status, and promotional offers via email or other communication channels. You can opt out of marketing communications at any time.</li>
                    <li>Personalization: We use browsing information and cookies to personalize your shopping experience, recommend products, and display targeted advertisements.</li>
                    <li>Analytics: We analyze website usage data to improve our products, services, and marketing strategies.</li>
                </ul>
                <div className="title">3 Data Security:</div>
                <ul>
                    <li>We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction.</li>
                    <li>Secure Payment: We partner with reputable payment processors to ensure the security of your payment information during transactions.</li>
                    <li>Encryption: We use Secure Socket Layer (SSL) encryption technology to encrypt data transmitted between your browser and our servers.</li>
                </ul>
                <div className="title">4 Data Sharing:</div>
                <ul>
                    <li>Third-Party Service Providers: We may share your personal information with trusted third-party service providers to facilitate order processing, shipping, and customer support. These service providers are contractually obligated to safeguard your data and use it solely for the purposes specified.</li>
                    <li>Legal Compliance: We may disclose your information when required by law, court order, or government regulation to protect our rights, property, or safety, or to comply with legal proceedings.</li>
                </ul>
                <div className="title">5 Your Rights:</div>
                <ul>
                    <li>Access and Correction: You have the right to access, update, or correct your personal information stored in our systems. You can manage your account settings or contact us for assistance.</li>
                    <li>Data Retention: We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law.</li>
                </ul>
            </div>

            <div className="one">
                <p>By using our website, you consent to the collection and use of your information as described in this Privacy Policy. We may update this policy periodically to reflect changes in our practices or legal requirements. We encourage you to review this policy regularly for updates. If you have any questions or concerns about our privacy practices, please <a href="help">contact us.</a> </p>
            </div>
        </div>
    );
};

export default Privacy;
