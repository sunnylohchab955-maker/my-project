
import "./dashboard.css";
export default function DashboardPage() {

  return (

    <>

      {/* Hero */}

      <section className="heroDashboard">

        <div>

          <span className="heroBadge">

            🚀 LeviconX OS

          </span>

          <h2>

            Good Evening,
            <br />

            Sunny 👋

          </h2>

          <p>

            Welcome back. Here's what's happening
            across your agency today.

          </p>

        </div>

      </section>

      {/* Statistics */}

      <section className="statsCards">

        <div className="card orange">

          <span>Total Bookings</span>

          <h3>26</h3>

          <small>+5 this week</small>

        </div>

        <div className="card">

          <span>Pending</span>

          <h3>8</h3>

          <small>Needs confirmation</small>

        </div>

        <div className="card">

          <span>Visitors Today</span>

          <h3>284</h3>

          <small>+18%</small>

        </div>

        <div className="card">

          <span>This Month</span>

          <h3>8,421</h3>

          <small>Website Visits</small>

        </div>

      </section>

      {/* Bottom Grid */}

      <section className="dashboardGrid">

        {/* Recent Bookings */}

        <div className="dashboardCard">

          <div className="cardHeader">

            <h3>

              Recent Bookings

            </h3>

            <button>

              View All

            </button>

          </div>

          <div className="bookingItem">

            <div>

              <strong>

                Sunny Lohchab

              </strong>

              <p>

                Website Design

              </p>

            </div>

            <span className="status pending">

              Pending

            </span>

          </div>

          <div className="bookingItem">

            <div>

              <strong>

                Rahul Sharma

              </strong>

              <p>

                SEO

              </p>

            </div>

            <span className="status confirmed">

              Confirmed

            </span>

          </div>

        </div>

        {/* Upcoming Calls */}

        <div className="dashboardCard">

          <div className="cardHeader">

            <h3>

              Upcoming Calls

            </h3>

          </div>

          <div className="callItem">

            <h4>

              10:00 AM

            </h4>

            <p>

              Discovery Call

            </p>

          </div>

          <div className="callItem">

            <h4>

              2:30 PM

            </h4>

            <p>

              Branding Meeting

            </p>

          </div>

        </div>

      </section>

    </>

  );

}