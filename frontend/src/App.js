import { ThemeProvider, createTheme } from "@mui/material/styles";
import LoginPage from "./admin/login/LoginPage";
import DashboardAdmin from "./admin/login/DashboardAdmin";
import CompanyVerification from "./admin/companies/CompanyVerification";
import CompanyLoginPage from "./admin/companies/CompanyLoginPage";
import HomePage from "./pages/HomePage";
import SearchBarMob2 from "./components/userinterface/SearchBarMob2";
import MainShowFilterJobsComponent from "./pages/jobs/MainShowFilterJobsComponent";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ShowJobsCards from "./pages/jobs/ShowJobsCards"
import JobDetailPage from "./pages/jobs/JobDetailPage"
import MyJobsPage from "./pages/jobs/MyJobsPage"
import AICopilotPage from "./pages/ai/AICopilotPage"
import Email from "./userinterface/userlogin/Email"
import ReadyNextPage from "./userinterface/userlogin/ReadyNextPage"
import EmailVerify from "./userinterface/userlogin/EmailVerify"
import EmailAddressConfirmed from "./userinterface/userlogin/EmailAddressConfirmed"
import Mobile from "./userinterface/userlogin/Mobile"
import Mobileotp from "./userinterface/userlogin/Mobileotp"
import WelcomeBack from "./userinterface/userlogin/WelcomeBack"
import JobSeeker from "./userinterface/userlogin/JobSeeker"
import Password  from "./userinterface/userlogin/Password"

const appTheme = createTheme({
  typography: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSize: 13,
    htmlFontSize: 14,
  },
});

function App() {
  return (
    <ThemeProvider theme={appTheme}>
    <div style={{ width: "100%" }}>
      <Router>
        <Routes>
          <Route element={<LoginPage />} path="/loginpage" />
          <Route element={<CompanyLoginPage />} path="/companylogin" />
          <Route
            element={<CompanyVerification />}
            path="/companyverification"
          />
          <Route element={<DashboardAdmin />} path="/dashboardadmin/*" />
          <Route element={<HomePage />} path="/" />
          <Route element={<ShowJobsCards />} path="/showjobscards" />
          <Route element={<JobDetailPage />} path="/job/:jobid" />
          <Route element={<MyJobsPage />} path="/myjobs" />
          <Route element={<AICopilotPage />} path="/ai-copilot" />
          <Route element={<SearchBarMob2 />} path="/searchbarmob2" />
          <Route element={<MainShowFilterJobsComponent />} path="/searchjobs" />
      
          <Route element={<ReadyNextPage />} path="/readynextpage" />
          <Route element={<WelcomeBack />} path="/welcomeback" />
          <Route element={<JobSeeker />} path="/jobSeeker" />
          <Route element={<Mobile />} path="/mobile" />
          <Route element={<Mobileotp />} path="/mobileotp" />
          <Route element={<Email />} path="/email" />
          <Route element={<Password />} path="/password" />
          <Route element={<EmailVerify />} path="/emailverify" />
          <Route element={<EmailAddressConfirmed />} path="/emailaddressconfirmed" />

          


        </Routes>
      </Router>
    </div>
    </ThemeProvider>
  );
}

export default App;



