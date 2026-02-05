import { Routes, Route } from "react-router-dom";

import ActiveHotspotUsers from  "./pages/hotspot/ActiveHotspotUsers";
import Users from "./pages/hotspot/Users";
import EmbeddedPage from "./pages/EmbeddedPage";
import Files from "./pages/hotspot/Files";
import Home from "./pages/Home";

import IpBinding from "./pages/hotspot/IpBinding";
import HotspotProfiles from "./pages/hotspot/ServerProfile";
import Vouchers from "./pages/hotspot/Vouchers";
import DhcpClients from "./pages/dhcp/Dhcp-clients";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbars from "./components/Navbars";
import BulkCreateHotspotUsers from "./pages/hotspot/CreateHotspotUser";



function App() {
  return (
    <>
      <Navbars />
      <Routes>
        <Route path="/hotspot/active" element={<ActiveHotspotUsers />} />
        <Route path="/hotspot/users" element={<Users />} />
        <Route path="/hotspot/create" element={<BulkCreateHotspotUsers />} />
        <Route path="/hotspot/ip-bindings" element={<IpBinding />} />
        <Route path="/hotspot/server/profiles" element={<HotspotProfiles />} />
        <Route path="/embedded" element={<EmbeddedPage />} />
        <Route path="/hotspot/server/profiles" element={<HotspotProfiles />} />
        <Route path="/hotspot/vouchers" element={<Vouchers />} />
        <Route path="/dhcp/clients" element={<DhcpClients />} />
        <Route path="/files" element={<Files />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
