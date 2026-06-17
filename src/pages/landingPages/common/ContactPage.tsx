import "../../../assets/styles/dashboardmenu.css"

const ContactPage = () => {
    return (
        <div id="card_comp" >

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
                {/* Envelope */}
                <div style={{ 
                    backgroundColor: '#ed6c24', 
                    borderRadius: '50%', 
                    minWidth: '80px', 
                    height: '80px', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    marginRight: '20px',
                    border: '4px solid #fff',
                    boxShadow: '0 0 0 2px #ed6c24'
                }}>
                    <span style={{ color: 'white', fontSize: '40px' }}>✉</span>
                </div>
                <div>
                    <h2>Write to Us:</h2>
                    <h3 style={{ margin: 0, fontSize: '18px' }}>For any query regarding this website, please contact the Web Information Manager :-</h3>
                </div>
            </div>
            <div className="table-responsive mb-4">
                <table className="table table-bordered" style={{ backgroundColor: '#e9f0ef', marginBottom: 0 }}>
                    <tbody>
                        <tr>
                            <td><strong>Name:</strong></td>
                            <td>Sh. S.K. Geeva</td>
                        </tr>
                        <tr>
                            <td><strong>Designation:</strong></td>
                            <td>Under Secretary (MVL)</td>
                        </tr>
                        <tr>
                            <td><strong>Email-id:</strong></td>
                            <td>wim[dot]rth[at]nic[dot]in</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="table-responsive">
                <table className="table table-bordered" style={{ backgroundColor: '#e9f0ef', marginBottom: 0 }}>
                    <thead>
                        <tr>
                            <th style={{ fontWeight: 'normal', width: '30%' }}>For any Technical Problems related to PUCC:</th>
                            <th style={{ fontWeight: 'normal' }}>Email-id</th>
                            <th style={{ fontWeight: 'normal' }}>Contact Number</th>
                            <th style={{ fontWeight: 'normal' }}>Timings</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td></td>
                            <td>helpdesk-vahan[at]gov[dot]in</td>
                            <td>+91-120-4925505</td>
                            <td>6:00 AM - 10:00 PM</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default ContactPage;