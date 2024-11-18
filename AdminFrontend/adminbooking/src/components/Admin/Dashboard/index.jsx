import './index.css'
const Dashboard = () => {
    return (
        <div className="main-dashboard" >
            <div className="line-text">
            <h1 className="dashboard-head">Welcome Back, Jack Miller</h1>
            <p className="para-text">Let&apos;s dive in and get things done.</p>
            </div>
            <div className="main-stats-card">
                <div className="first-all-stats-card">
                    <div className="flex-card-stats"> 
                        <div className="first-card"></div>
                        <div className="first-card"></div> 
                        <div className="first-card"></div>
                        <div className="first-card"></div>
                    </div>
                </div>

            </div>
        </div>
    )

}


export default Dashboard;