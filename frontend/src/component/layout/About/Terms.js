import React from "react";
import "./Privcy.css";

const Terms = () => {
    
    return (
        <div className="main">
            <div className="one">
                <h3>Terms and conditions</h3>
                <p>Welcome to our laptop selling e-commerce website. Before using our services, please read these terms and conditions carefully. By accessing or using our website, you agree to be bound by these terms and conditions.</p>
            </div>
            <div className="second">
                <div className="title">1 Acceptance of Terms: </div>
                    <ul>
                        <li>By accessing or using our website, you agree to abide by these terms and conditions. If you do not agree to these terms, please do not use our website.</li>
                    </ul>
                <div className="title">2. Products:</div>
                <ul>
                    <li> We strive to provide accurate descriptions and images of all products listed on our website. However, we cannot guarantee the accuracy or completeness of such information. Prices are subject to change without notice.</li>
                </ul>
                <div className="title">3. Ordering: </div>
                <ul>
                    <li>When you place an order on our website, you are making an offer to purchase the products at the specified price. We reserve the right to accept or reject any order at our discretion. Once your order is accepted, we will send you a confirmation email.</li>
                </ul>
                <div className="title">4. Payment:</div>
                <ul>
                    <li>Payment for orders must be made in full at the time of purchase. We accept various payment methods, including credit/debit cards, electronic funds transfer, and other secure payment gateways. All transactions are processed securely.</li>
                </ul>
                <div className="title">5. Shipping: </div>
                <ul>
                    <li>We aim to ship all orders promptly. However, shipping times may vary depending on your location and product availability. We are not responsible for any delays caused by shipping carriers or customs clearance.</li>
                </ul>
                <div className="title">6. Returns and Refunds: </div>
                <ul>
                    <li>We want you to be satisfied with your purchase. If you are not completely satisfied with your order, you may return it for a refund or exchange within the specified return period. Please refer to our Returns Policy for more information.</li>
                </ul>
                <div className="title">7. Warranty:</div>
                <ul>
                    <li>All products sold on our website come with a manufacturer's warranty. Please refer to the warranty terms provided with your product for details on coverage and duration. We are not responsible for any damages or defects not covered by the manufacturer's warranty.</li>
                </ul>
                <div className="title">8. Limitation of Liability:</div>
                <ul>
                    <li>We strive to provide accurate and reliable information on our website. However, we make no representations or warranties of any kind, express or implied, regarding the accuracy, reliability, or completeness of the information provided. In no event shall we be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in any way connected with the use of our website or the products purchased through our website.</li>
                </ul>
                <div className="title">9. Privacy:</div>
                <ul>
                    <li>Your privacy is important to us. Please refer to our <a href="privacypolicy">Privacy Policy</a> for information on how we collect, use, and protect your personal information.</li>
                </ul>
                <div className="title">10. Governing Law:</div>
                <ul>
                    <li>These terms and conditions shall be governed by and construed in accordance with the laws of [Jurisdiction]. Any disputes arising out of or in connection with these terms and conditions shall be subject to the exclusive jurisdiction of the courts of [Jurisdiction].</li>
                </ul>
            </div>

            <div className="one">
                <p>By using our website, you acknowledge that you have read, understood, and agreed to these terms and conditions. If you have any questions or concerns, please <a href="help">contact us.</a> </p>
            </div>
        </div>
    );
};

export default Terms;
